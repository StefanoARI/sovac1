import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import consentHandler from '../api/consent';

const app = express();
const port = Number(process.env.PORT || 3000);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

app.all('/api/consent', (req, res) => {
  void consentHandler(req, res);
});

const distDir = path.resolve(process.cwd(), 'dist');
app.use(express.static(distDir));
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Sovac server listening on port ${port}`);
});
