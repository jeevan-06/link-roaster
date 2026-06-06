require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const roastRoutes = require('./routes/roast');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Security ─────────────────────────────────────────────────────────────────
app.set('trust proxy', 1); // Trust first proxy for rate limiting behind Vercel/Railway
app.use(helmet());

// ── CORS ──────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:4173', // Vite preview
];
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (Postman, curl, Railway health checks)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

// ── Rate Limiting ─────────────────────────────────────────────────────────────
const roastLimiter = rateLimit({
  windowMs: 60 * 1000,       // 1 minute
  max: 8,                    // 8 roasts per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'TOO_MANY_REQUESTS',
    message: 'Slow down, roaster. Max 8 roasts per minute.',
  },
});

const feedLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { error: 'TOO_MANY_REQUESTS', message: 'Too many requests.' },
});

// ── Body Parsing ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// ── Logging ───────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/roast', roastLimiter, roastRoutes);
app.use('/api/roasts', feedLimiter, roastRoutes);
app.use('/api/stats', feedLimiter, roastRoutes);
app.use('/api/trending', feedLimiter, roastRoutes);
app.use('/api/search', feedLimiter, roastRoutes);
app.use('/api/roasts', feedLimiter, roastRoutes);

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'NOT_FOUND', message: 'Endpoint not found.' });
});

// ── Global Error Handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Error]', err.message);
  res.status(500).json({
    error: 'SERVER_ERROR',
    message: process.env.NODE_ENV === 'production'
      ? 'Internal server error.'
      : err.message,
  });
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🔥 URL Roaster server running on http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
