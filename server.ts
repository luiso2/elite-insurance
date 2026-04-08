import express, { type Request, type Response } from 'express';
import cors from 'cors';
import pg from 'pg';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// CORS — only allow specific origins
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:5173'];

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST'],
}));

app.use(express.json());

// Rate limiting for lead submissions (15 requests per 15 min per IP)
const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiadas solicitudes. Intenta de nuevo en unos minutos.' },
});

// Postgres connection
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL || process.env.DATABASE_PUBLIC_URL,
  ssl: process.env.DATABASE_URL ? false : { rejectUnauthorized: false },
});

// Health check
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch {
    res.status(500).json({ status: 'error', db: 'disconnected' });
  }
});

// Save lead (rate limited)
app.post('/api/leads', leadLimiter, async (req: Request, res: Response) => {
  const { name, email, phone, insuranceType, message } = req.body;

  if (!name || !email || !phone) {
    res.status(400).json({ error: 'Nombre, email y teléfono son requeridos' });
    return;
  }

  try {
    const result = await pool.query(
      'INSERT INTO leads (name, email, phone, insurance_type, message, source) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, created_at',
      [name, email, phone, insuranceType || null, message || null, 'chatbot']
    );
    res.status(201).json({ success: true, lead: result.rows[0] });
  } catch (err) {
    console.error('Error saving lead:', err);
    res.status(500).json({ error: 'Error al guardar la información' });
  }
});

// Serve static files from dist/
app.use(express.static(path.join(__dirname, 'dist')));

// SPA fallback
app.get('/{*splat}', (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Elite Insurance server running on port ${PORT}`);
});
