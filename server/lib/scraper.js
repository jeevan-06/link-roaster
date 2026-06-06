const axios = require('axios');
const cheerio = require('cheerio');
const sanitizeHtml = require('sanitize-html');

// Known sites that block scrapers with specific messages
const KNOWN_BLOCKERS = {
  'twitter.com': 'SOCIAL_BLOCK',
  'x.com': 'SOCIAL_BLOCK',
  'instagram.com': 'SOCIAL_BLOCK',
  'facebook.com': 'SOCIAL_BLOCK',
  'linkedin.com': 'SOCIAL_BLOCK',
  'tiktok.com': 'SOCIAL_BLOCK',
};

/**
 * Scrapes a URL and returns structured page content.
 * @param {string} rawUrl - The URL to scrape
 * @returns {{ title, description, content, domain, contentType, wordCount }}
 */
async function scrapePage(rawUrl) {
  // ── 1. Validate URL format ─────────────────────────────────────────────────
  let url;
  try {
    url = new URL(rawUrl);
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error('Only http/https URLs are supported.');
    }
  } catch {
    const err = new Error('Invalid URL format. Make sure to include https://');
    err.code = 'INVALID_URL';
    throw err;
  }

  // ── 2. Check known blockers ────────────────────────────────────────────────
  const domain = url.hostname.replace(/^www\./, '');
  if (KNOWN_BLOCKERS[domain]) {
    const err = new Error(
      `${domain} blocks automated access. Even we can't sneak in there.`
    );
    err.code = KNOWN_BLOCKERS[domain];
    throw err;
  }

  // ── 3. Fetch the page ──────────────────────────────────────────────────────
  let response;
  try {
    response = await axios.get(rawUrl, {
      timeout: 12000,
      maxRedirects: 5,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
          '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
      },
      responseType: 'text',
      validateStatus: (status) => status < 500, // Handle 4xx manually
    });
  } catch (axiosErr) {
    if (axiosErr.code === 'ENOTFOUND' || axiosErr.code === 'EAI_AGAIN') {
      const err = new Error(
        `Domain "${domain}" doesn't exist or can't be reached.`
      );
      err.code = 'DOMAIN_NOT_FOUND';
      throw err;
    }
    if (axiosErr.code === 'ECONNABORTED' || axiosErr.code === 'ETIMEDOUT') {
      const err = new Error('The page took too long to respond. It might be down.');
      err.code = 'TIMEOUT';
      throw err;
    }
    if (axiosErr.code === 'ECONNREFUSED') {
      const err = new Error('Connection refused. The server rejected our request.');
      err.code = 'CONNECTION_REFUSED';
      throw err;
    }
    const err = new Error(`Network error: ${axiosErr.message}`);
    err.code = 'NETWORK_ERROR';
    throw err;
  }

  // ── 4. Check HTTP status ───────────────────────────────────────────────────
  if (response.status === 403 || response.status === 401) {
    const err = new Error(
      `Access denied (${response.status}). This page requires authentication or blocks bots.`
    );
    err.code = 'ACCESS_DENIED';
    throw err;
  }
  if (response.status === 404) {
    const err = new Error("Page not found (404). That URL doesn't lead anywhere.");
    err.code = 'NOT_FOUND';
    throw err;
  }
  if (response.status >= 400) {
    const err = new Error(
      `Page returned HTTP ${response.status}. Something's broken on their end.`
    );
    err.code = 'HTTP_ERROR';
    throw err;
  }

  // ── 5. Parse HTML ──────────────────────────────────────────────────────────
  const contentType = response.headers['content-type'] || '';
  if (!contentType.includes('text/html') && !contentType.includes('text/plain')) {
    // If it's a PDF, image, etc.
    const err = new Error(
      `This URL points to a ${contentType.split(';')[0]} file, not a web page.`
    );
    err.code = 'UNSUPPORTED_CONTENT';
    throw err;
  }

  const $ = cheerio.load(response.data);

  // Remove non-content elements
  $(
    'script, style, noscript, nav, footer, header, aside, ' +
    '.cookie-banner, .ad, .advertisement, .popup, .modal, ' +
    '[aria-hidden="true"], .sr-only'
  ).remove();

  // ── 6. Extract metadata ────────────────────────────────────────────────────
  const title =
    $('meta[property="og:title"]').attr('content') ||
    $('title').text() ||
    $('h1').first().text() ||
    domain;

  const description =
    $('meta[property="og:description"]').attr('content') ||
    $('meta[name="description"]').attr('content') ||
    '';

  const ogImage =
    $('meta[property="og:image"]').attr('content') || null;

  const siteName =
    $('meta[property="og:siteName"]').attr('content') ||
    $('meta[property="og:site_name"]').attr('content') ||
    domain;

  // ── 7. Extract body content ────────────────────────────────────────────────
  // Priority: article > main > body
  let contentEl =
    $('article').first() ||
    $('[role="main"]').first() ||
    $('main').first() ||
    $('body');

  // Collect paragraphs and headings
  const textParts = [];
  contentEl.find('h1, h2, h3, h4, p, li, blockquote, td').each((_, el) => {
    const tag = el.tagName.toLowerCase();
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text.length > 30) {
      if (['h1', 'h2', 'h3'].includes(tag)) {
        textParts.push(`[HEADING] ${text}`);
      } else {
        textParts.push(text);
      }
    }
  });

  let content = textParts.join('\n').trim();

  // Fallback: if no structured content found, grab all text
  if (content.length < 100) {
    content = sanitizeHtml($('body').text(), { allowedTags: [] })
      .replace(/\s+/g, ' ')
      .trim();
  }

  if (content.length < 50) {
    const err = new Error(
      "Couldn't extract any readable text from this page. It might be JavaScript-heavy or empty."
    );
    err.code = 'NO_CONTENT';
    throw err;
  }

  // ── 8. Truncate to reasonable length ──────────────────────────────────────
  const MAX_CHARS = 4000;
  const truncated = content.length > MAX_CHARS
    ? content.slice(0, MAX_CHARS) + '... [content truncated]'
    : content;

  const wordCount = content.split(/\s+/).length;

  return {
    title: title.trim().slice(0, 200),
    description: description.trim().slice(0, 500),
    content: truncated,
    domain,
    siteName,
    ogImage,
    wordCount,
    url: rawUrl,
  };
}

module.exports = { scrapePage };
