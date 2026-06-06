const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/**
 * Generates an AI roast for scraped page content.
 * Returns structured JSON with title, summary, roast, verdict, trust_score, and red_flags.
 */
async function generateRoast({ title, description, content, domain, url, siteName }, style = 'Funny') {
  const personalities = {
    'Funny': 'playful, witty humor with clever pop-culture references. Funny but not overly mean.',
    'Savage': 'ruthless, brutal roasting. Point out every flaw, buzzword, and logical fallacy with no mercy.',
    'Professional': 'constructive, sharp critique. Focus on UX, marketing claims, and credibility like a senior consultant.',
    'Sarcastic': 'dry, biting sarcasm. Roll your eyes at their claims and mock their corporate speak.',
  };

  const selectedPersonality = personalities[style] || personalities['Funny'];

  const systemPrompt = `You are "Link Roaster AI" — an elite web intelligence analyst.
Your task is to analyze the provided web page and generate a structured JSON report.
Your roasting style for this task MUST BE: ${selectedPersonality}.

Respond strictly with a JSON object matching this schema. NO markdown formatting around the JSON, NO preamble.
{
  "title": "A short, catchy title for your roast report",
  "summary": "2-3 concise, informative sentences summarizing what this page is actually about.",
  "roast": "A dedicated roast paragraph based on your assigned personality. Target their hype, claims, and design.",
  "verdict": "One punchy, memorable sentence summarizing the final ruling.",
  "trust_score": integer between 0 and 100 (0 = complete scam, 100 = Wikipedia level credible),
  "red_flags": ["list", "of", "1-4", "specific red flags like 'Excessive Advertising', 'Clickbait Headline', 'No Sources', 'Suspicious Claims', or empty array"]
}`;

  const userPrompt = `URL: ${url}
Domain: ${domain}
Site Name: ${siteName}
Meta Description: ${description}

Page Content:
${content}`;

  try {
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1000,
      messages: [{ role: 'user', content: userPrompt }],
      system: systemPrompt,
    });

    const rawText = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('');

    const cleaned = rawText.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      const match = cleaned.match(/\{[\s\S]*\}/);
      if (match) {
        parsed = JSON.parse(match[0]);
      } else {
        throw new Error('Claude returned non-JSON response');
      }
    }

    return {
      title: String(parsed.title || title || 'Unknown Page'),
      summary: String(parsed.summary || 'No summary available.'),
      roast: String(parsed.roast || 'This page defies roasting.'),
      verdict: String(parsed.verdict || '🤷 No verdict.'),
      trust_score: clamp(Number(parsed.trust_score) || 50, 0, 100),
      red_flags: Array.isArray(parsed.red_flags) ? parsed.red_flags.slice(0, 4) : [],
      roast_style: style
    };
  } catch (err) {
    console.error('[Claude Error]', err.message);
    if (err.status === 429) {
      const apiErr = new Error('AI rate limit hit. Try again in a moment.');
      apiErr.code = 'AI_RATE_LIMIT';
      throw apiErr;
    }
    if (err.status === 401) {
      const apiErr = new Error('Invalid Anthropic API key. Check your .env file.');
      apiErr.code = 'AI_AUTH_ERROR';
      throw apiErr;
    }
    if (err.status === 408 || err.type === 'timeout') {
      const apiErr = new Error('AI response timed out.');
      apiErr.code = 'TIMEOUT';
      throw apiErr;
    }
    const apiErr = new Error('AI generation failed. The roast machine is jammed.');
    apiErr.code = 'AI_ERROR';
    throw apiErr;
  }
}

async function generateBattle(pageA, pageB) {
  const systemPrompt = `You are "Link Roaster AI" — an elite web intelligence analyst moderating a Roast Battle between two URLs.
Compare both pages on credibility, readability, content quality, and usefulness. Select a clear winner.
Respond strictly with a JSON object matching this schema. NO markdown formatting, NO preamble.
{
  "summaryA": "1 sentence summary of Page A",
  "summaryB": "1 sentence summary of Page B",
  "winner": "A" or "B" or "TIE",
  "reasoning": "A punchy, witty paragraph explaining exactly why the winner won (or why both are equally terrible).",
  "scoreA": integer 0-100,
  "scoreB": integer 0-100
}`;

  const userPrompt = `--- PAGE A ---
URL: ${pageA.url}
Title: ${pageA.title}
Content: ${pageA.content.substring(0, 2000)}

--- PAGE B ---
URL: ${pageB.url}
Title: ${pageB.title}
Content: ${pageB.content.substring(0, 2000)}`;

  try {
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1000,
      messages: [{ role: 'user', content: userPrompt }],
      system: systemPrompt,
    });

    const rawText = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    const cleaned = rawText.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
    
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      const match = cleaned.match(/\{[\s\S]*\}/);
      if (match) parsed = JSON.parse(match[0]);
      else throw new Error('Claude returned non-JSON response');
    }

    return {
      summaryA: parsed.summaryA || 'No summary',
      summaryB: parsed.summaryB || 'No summary',
      winner: parsed.winner || 'TIE',
      reasoning: parsed.reasoning || 'No reasoning provided.',
      scoreA: Number(parsed.scoreA) || 50,
      scoreB: Number(parsed.scoreB) || 50
    };
  } catch (err) {
    console.error('[Claude Battle Error]', err.message);
    const apiErr = new Error('AI battle generation failed.');
    apiErr.code = 'AI_ERROR';
    throw apiErr;
  }
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

module.exports = { generateRoast, generateBattle };
