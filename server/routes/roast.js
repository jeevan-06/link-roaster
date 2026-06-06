const express = require('express');
const router = express.Router();
const { performance } = require('perf_hooks');
const { scrapePage } = require('../lib/scraper');
const { generateRoast, generateBattle } = require('../lib/ai-provider');
const {
  saveRoast,
  getRoasts,
  getRoastById,
  deleteRoast,
  getStats,
  searchRoasts
} = require('../lib/supabase');

router.post('/', async (req, res) => {
  const { url, personality = 'Funny' } = req.body;

  if (!url || typeof url !== 'string' || url.trim().length === 0) {
    return res.status(400).json({ error: 'MISSING_URL', message: 'Please provide a URL to roast.' });
  }

  const trimmedUrl = url.trim();

  try {
    const t0 = performance.now();
    const pageData = await scrapePage(trimmedUrl);
    const t1 = performance.now();
    const roastData = await generateRoast(pageData, personality);
    const t2 = performance.now();

    const saved = await saveRoast({
      url: trimmedUrl,
      title: roastData.title,
      summary: roastData.summary,
      roast: roastData.roast,
      verdict: roastData.verdict,
      trust_score: roastData.trust_score,
      roast_style: roastData.roast_style,
      red_flags: roastData.red_flags
    });
    const t3 = performance.now();

    const scrapeTime = (t1 - t0).toFixed(2);
    const aiTime = (t2 - t1).toFixed(2);
    const dbTime = (t3 - t2).toFixed(2);
    const totalTime = (t3 - t0).toFixed(2);
    console.log(`[Metrics] /roast - Scrape: ${scrapeTime}ms | AI: ${aiTime}ms | DB: ${dbTime}ms | Total: ${totalTime}ms`);

    return res.status(201).json({ success: true, roast: saved });
  } catch (err) {
    console.error(`[Roast Error] ${err.code}: ${err.message}`);
    const status = {
      INVALID_URL: 400, SOCIAL_BLOCK: 422, DOMAIN_NOT_FOUND: 422, TIMEOUT: 408,
      ACCESS_DENIED: 403, NOT_FOUND: 404, HTTP_ERROR: 422, NO_CONTENT: 422,
      UNSUPPORTED_CONTENT: 422, AI_RATE_LIMIT: 429, AI_AUTH_ERROR: 500, AI_ERROR: 500,
      CONNECTION_REFUSED: 422, NETWORK_ERROR: 422
    }[err.code] || 500;
    return res.status(status).json({ error: err.code || 'SERVER_ERROR', message: err.message });
  }
});

router.post('/battle', async (req, res) => {
  const { urlA, urlB } = req.body;
  if (!urlA || !urlB) return res.status(400).json({ error: 'MISSING_URL', message: 'Provide both URLs.' });

  try {
    const t0 = performance.now();
    // Scrape concurrently
    const [pageA, pageB] = await Promise.all([
      scrapePage(urlA.trim()),
      scrapePage(urlB.trim())
    ]);
    const t1 = performance.now();

    const battleData = await generateBattle(pageA, pageB);
    const t2 = performance.now();

    const scrapeTime = (t1 - t0).toFixed(2);
    const aiTime = (t2 - t1).toFixed(2);
    const totalTime = (t2 - t0).toFixed(2);
    console.log(`[Metrics] /battle - Scrape: ${scrapeTime}ms | AI: ${aiTime}ms | DB: 0.00ms (ephemeral) | Total: ${totalTime}ms`);

    return res.json({ battle: battleData, pageA: { url: urlA, title: pageA.title }, pageB: { url: urlB, title: pageB.title } });
  } catch (err) {
    const status = err.code ? 422 : 500;
    return res.status(status).json({ error: err.code || 'SERVER_ERROR', message: err.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const stats = await getStats();
    return res.json(stats);
  } catch (err) {
    return res.status(500).json({ error: 'DB_ERROR', message: err.message });
  }
});

router.get('/search', async (req, res) => {
  const q = req.query.q;
  if (!q || q.trim().length < 2) return res.status(400).json({ error: 'INVALID_QUERY', message: 'Min 2 chars.' });
  try {
    const roasts = await searchRoasts(q.trim());
    return res.json({ roasts });
  } catch (err) {
    return res.status(500).json({ error: 'DB_ERROR', message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);
    const offset = parseInt(req.query.offset) || 0;
    const { roasts, total } = await getRoasts({ limit, offset });
    return res.json({ roasts, total, limit, offset });
  } catch (err) {
    return res.status(500).json({ error: 'DB_ERROR', message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const roast = await getRoastById(req.params.id);
    if (!roast) return res.status(404).json({ error: 'NOT_FOUND', message: 'Roast not found.' });
    return res.json({ roast });
  } catch (err) {
    return res.status(500).json({ error: 'DB_ERROR', message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await deleteRoast(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'DB_ERROR', message: err.message });
  }
});

module.exports = router;
