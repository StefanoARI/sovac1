-- Schema MySQL per la registrazione a norma GDPR dei consensi Cookie (Art. 7 Reg. UE 2016/679)
-- Eseguire sul database MySQL di produzione prima di collegare le variabili MYSQL_*

CREATE TABLE IF NOT EXISTS `cookie_consents` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `consent_id` CHAR(36) NOT NULL COMMENT 'UUID univoco assegnato al browser/ricevuta di consenso',
  `action` ENUM('accept_all', 'reject_all', 'custom', 'revoke') NOT NULL,
  `necessary` TINYINT(1) NOT NULL DEFAULT 1,
  `external_media` TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Mappe Google Maps e contenuti terze parti',
  `analytics` TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Statistiche tecniche aggregate',
  `policy_version` VARCHAR(32) NOT NULL DEFAULT '2026-12-v1',
  `page_url` VARCHAR(512) NOT NULL DEFAULT '',
  `user_agent` VARCHAR(512) NOT NULL DEFAULT '',
  `ip_hash` CHAR(64) NOT NULL DEFAULT '' COMMENT 'SHA-256 salted dell indirizzo IP per prova consenso GDPR',
  `proof_payload` JSON NOT NULL COMMENT 'Snapshot completo delle scelte espresse',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_consent_id` (`consent_id`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_policy_version` (`policy_version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
