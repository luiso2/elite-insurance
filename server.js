import express from 'express';
import cors from 'cors';
import pg from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Postgres connection
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL || process.env.DATABASE_PUBLIC_URL,
  ssl: process.env.DATABASE_URL ? false : { rejectUnauthorized: false }
});

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch {
    res.status(500).json({ status: 'error', db: 'disconnected' });
  }
});

// Save lead
app.post('/api/leads', async (req, res) => {
  const { name, email, phone, insuranceType, message } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Nombre, email y teléfono son requeridos' });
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

// Get leads (admin)
app.get('/api/leads', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC LIMIT 100');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching leads:', err);
    res.status(500).json({ error: 'Error al obtener leads' });
  }
});

// Serve static files from dist/
app.use(express.static(path.join(__dirname, 'dist')));

// SPA fallback — all non-API routes serve index.html
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Elite Insurance server running on port ${PORT}`);
});
