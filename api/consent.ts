import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import mysql from 'mysql2/promise';

type ConsentAction = 'accept_all' | 'reject_all' | 'custom' | 'revoke';

interface ConsentRequestBody {
  consentId: string;
  action: ConsentAction;
  necessary: boolean;
  externalMedia: boolean;
  analytics: boolean;
  policyVersion: string;
  pageUrl?: string;
}

interface NodeRequest extends IncomingMessage {
  body?: unknown;
}

let pool: mysql.Pool | null = null;
let tableInitialized = false;

function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.MYSQL_HOST &&
      process.env.MYSQL_DATABASE &&
      process.env.MYSQL_USER &&
      process.env.MYSQL_PASSWORD !== undefined
  );
}

function getPool(): mysql.Pool {
  if (!pool) {
    const useSsl = process.env.MYSQL_SSL !== 'false';
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      database: process.env.MYSQL_DATABASE,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
    });
  }
  return pool;
}

async function ensureConsentTable(db: mysql.Pool): Promise<void> {
  if (tableInitialized) return;
  await db.execute(`
    CREATE TABLE IF NOT EXISTS \`cookie_consents\` (
      \`id\` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      \`consent_id\` CHAR(36) NOT NULL,
      \`action\` ENUM('accept_all', 'reject_all', 'custom', 'revoke') NOT NULL,
      \`necessary\` TINYINT(1) NOT NULL DEFAULT 1,
      \`external_media\` TINYINT(1) NOT NULL DEFAULT 0,
      \`analytics\` TINYINT(1) NOT NULL DEFAULT 0,
      \`policy_version\` VARCHAR(32) NOT NULL DEFAULT '2026-12-v1',
      \`page_url\` VARCHAR(512) NOT NULL DEFAULT '',
      \`user_agent\` VARCHAR(512) NOT NULL DEFAULT '',
      \`ip_hash\` CHAR(64) NOT NULL DEFAULT '',
      \`proof_payload\` JSON NOT NULL,
      \`created_at\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      PRIMARY KEY (\`id\`),
      KEY \`idx_consent_id\` (\`consent_id\`),
      KEY \`idx_created_at\` (\`created_at\`),
      KEY \`idx_policy_version\` (\`policy_version\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);
  tableInitialized = true;
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: NodeRequest): Promise<unknown> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return null;
  return JSON.parse(raw);
}

function validatePayload(data: unknown): ConsentRequestBody | null {
  if (!data || typeof data !== 'object') return null;
  const record = data as Record<string, unknown>;

  const validActions: ConsentAction[] = ['accept_all', 'reject_all', 'custom', 'revoke'];
  if (typeof record.action !== 'string' || !validActions.includes(record.action as ConsentAction)) {
    return null;
  }

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (typeof record.consentId !== 'string' || !uuidRegex.test(record.consentId)) {
    return null;
  }

  if (typeof record.policyVersion !== 'string' || record.policyVersion.length > 32) {
    return null;
  }

  return {
    consentId: record.consentId,
    action: record.action as ConsentAction,
    necessary: true,
    externalMedia: Boolean(record.externalMedia),
    analytics: Boolean(record.analytics),
    policyVersion: record.policyVersion.slice(0, 32),
    pageUrl: typeof record.pageUrl === 'string' ? record.pageUrl.slice(0, 512) : '',
  };
}

function hashClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
    ? forwarded.split(',')[0]?.trim()
    : req.socket?.remoteAddress || '';

  const salt = process.env.CONSENT_IP_SALT || 'sovac-default-salt-configure-in-env';
  return crypto.createHash('sha256').update(`${salt}:${rawIp}`).digest('hex');
}

export default async function handler(req: NodeRequest, res: ServerResponse) {
  if (req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      databaseConfigured: isDatabaseConfigured(),
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
  }

  const payload = validatePayload(parsedBody);
  if (!payload) {
    return sendJson(res, 400, { ok: false, error: 'Invalid consent fields' });
  }

  if (!isDatabaseConfigured()) {
    return sendJson(res, 202, {
      ok: true,
      persisted: false,
      reason: 'mysql_not_configured',
      consentId: payload.consentId,
    });
  }

  try {
    const db = getPool();
    await ensureConsentTable(db);

    const userAgentHeader = req.headers['user-agent'];
    const userAgent =
      typeof userAgentHeader === 'string' ? userAgentHeader.slice(0, 512) : '';
    const ipHash = hashClientIp(req);
    const proofPayload = JSON.stringify({
      consentId: payload.consentId,
      action: payload.action,
      preferences: {
        necessary: true,
        externalMedia: payload.externalMedia,
        analytics: payload.analytics,
      },
      policyVersion: payload.policyVersion,
      recordedAtIso: new Date().toISOString(),
    });

    await db.execute(
      `INSERT INTO \`cookie_consents\`
        (\`consent_id\`, \`action\`, \`necessary\`, \`external_media\`, \`analytics\`, \`policy_version\`, \`page_url\`, \`user_agent\`, \`ip_hash\`, \`proof_payload\`)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        payload.consentId,
        payload.action,
        1,
        payload.externalMedia ? 1 : 0,
        payload.analytics ? 1 : 0,
        payload.policyVersion,
        payload.pageUrl || '',
        userAgent,
        ipHash,
        proofPayload,
      ]
    );

    return sendJson(res, 201, {
      ok: true,
      persisted: true,
      consentId: payload.consentId,
    });
  } catch (err) {
    console.error('[consent] MySQL write error:', err instanceof Error ? err.message : err);
    return sendJson(res, 500, {
      ok: false,
      persisted: false,
      error: 'Database persistence failed',
    });
  }
}
