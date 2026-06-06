const { callGeminiRoast, callGeminiBattle } = require('./gemini');

// Future providers would be required here.
// const { callOpenAIRoast } = require('./openai');

const REQUIRED_ROAST_FIELDS = ['title', 'summary', 'roast', 'verdict', 'trust_score', 'red_flags'];
const REQUIRED_BATTLE_FIELDS = ['summaryA', 'summaryB', 'winner', 'reasoning', 'scoreA', 'scoreB'];

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function parseAndValidateJSON(rawText, requiredFields) {
  const cleaned = rawText.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
  
  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      parsed = JSON.parse(match[0]);
    } else {
      throw new Error('Non-JSON response');
    }
  }

  for (const field of requiredFields) {
    if (parsed[field] === undefined || parsed[field] === null) {
      throw new Error(`Missing required field: ${field}`);
    }
  }

  return parsed;
}

async function executeWithRetry(fn, args, requiredFields, retries = 1) {
  let lastError;
  for (let i = 0; i <= retries; i++) {
    try {
      const rawText = await fn(...args);
      return parseAndValidateJSON(rawText, requiredFields);
    } catch (err) {
      lastError = err;
      if (err.code === 'AI_RATE_LIMIT' || err.code === 'AI_AUTH_ERROR' || err.code === 'TIMEOUT') {
        // Do not retry on explicit provider availability/auth errors
        throw err;
      }
      console.warn(`[AI Provider] Validation/Parsing failed, retrying... Attempt ${i + 1}/${retries + 1}. Error: ${err.message}`);
    }
  }
  
  // If we exhaust retries or hit a hard error, fallback to service unavailable
  console.error('[AI Provider] Fatal error after retries:', lastError.message);
  const err = new Error('AI Service Unavailable');
  err.code = 'AI_SERVICE_UNAVAILABLE';
  throw err;
}

async function generateRoast(pageData, style = 'Funny') {
  const provider = process.env.AI_PROVIDER || 'gemini';
  
  let rawCallFn;
  if (provider === 'gemini') {
    rawCallFn = callGeminiRoast;
  } else {
    // Fallback or explicit routing logic
    rawCallFn = callGeminiRoast;
  }

  const parsed = await executeWithRetry(rawCallFn, [pageData, style], REQUIRED_ROAST_FIELDS);

  return {
    title: String(parsed.title),
    summary: String(parsed.summary),
    roast: String(parsed.roast),
    verdict: String(parsed.verdict),
    trust_score: clamp(Number(parsed.trust_score) || 50, 0, 100),
    red_flags: Array.isArray(parsed.red_flags) ? parsed.red_flags : [],
    roast_style: style
  };
}

async function generateBattle(pageA, pageB) {
  const provider = process.env.AI_PROVIDER || 'gemini';
  
  let rawCallFn;
  if (provider === 'gemini') {
    rawCallFn = callGeminiBattle;
  } else {
    rawCallFn = callGeminiBattle;
  }

  const parsed = await executeWithRetry(rawCallFn, [pageA, pageB], REQUIRED_BATTLE_FIELDS);

  return {
    summaryA: String(parsed.summaryA),
    summaryB: String(parsed.summaryB),
    winner: String(parsed.winner),
    reasoning: String(parsed.reasoning),
    scoreA: clamp(Number(parsed.scoreA) || 50, 0, 100),
    scoreB: clamp(Number(parsed.scoreB) || 50, 0, 100)
  };
}

module.exports = { generateRoast, generateBattle };
