const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI = null;

function getClient() {
  if (!genAI) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set');
    }
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return genAI;
}

/**
 * Raw call to Gemini to generate a roast.
 */
async function callGeminiRoast({ title, description, content, domain, url, siteName }, style) {
  const personalities = {
    'Funny': 'humorous, witty, clever pop-culture references. Funny but not overly mean.',
    'Savage': 'ruthless, brutal roasting. Point out every flaw, buzzword, and logical fallacy with no mercy.',
    'Professional': 'constructive, sharp critique. Focus on UX, marketing claims, and credibility like a senior consultant.',
    'Sarcastic': 'dry, biting sarcasm. Roll your eyes at their claims and mock their corporate speak.',
  };

  const selectedPersonality = personalities[style] || personalities['Funny'];

  const systemInstruction = `You are "Link Roaster AI" — an elite web intelligence analyst.
Your task is to analyze the provided web page and generate a structured JSON report.

Requirements:
1. Generate useful summaries of the page content.
2. Generate highly humorous roasts (Style: ${selectedPersonality}).
3. Identify suspicious claims, dark patterns, or false advertising.
4. Produce accurate trust scores (0-100) based on transparency, design, and realistic claims.
5. Avoid offensive or harmful content. Keep it satirical and focused on the website/company, not individuals.

Respond strictly with a JSON object matching this schema. NO markdown formatting around the JSON, NO preamble.
{
  "title": "A short, catchy title for your roast report",
  "summary": "2-3 concise, informative sentences summarizing what this page is actually about.",
  "roast": "A dedicated roast paragraph based on your assigned personality.",
  "verdict": "One punchy, memorable sentence summarizing the final ruling.",
  "trust_score": integer between 0 and 100,
  "red_flags": ["list", "of", "1-4", "specific red flags"]
}`;

  const userPrompt = `URL: ${url}
Domain: ${domain}
Site Name: ${siteName}
Meta Description: ${description}

Page Content:
${content}`;

  try {
    const client = getClient();
    const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
    const model = client.getGenerativeModel({ 
      model: modelName,
      systemInstruction: systemInstruction,
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = await model.generateContent(userPrompt);
    return result.response.text();
  } catch (err) {
    throw handleGeminiError(err);
  }
}

/**
 * Raw call to Gemini to generate a battle.
 */
async function callGeminiBattle(pageA, pageB) {
  const systemInstruction = `You are "Link Roaster AI" — an elite web intelligence analyst moderating a Roast Battle between two URLs.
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
    const client = getClient();
    const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
    const model = client.getGenerativeModel({ 
      model: modelName,
      systemInstruction: systemInstruction,
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = await model.generateContent(userPrompt);
    return result.response.text();
  } catch (err) {
    throw handleGeminiError(err);
  }
}

function handleGeminiError(err) {
  const msg = err.message.toLowerCase();
  if (msg.includes('429') || msg.includes('quota') || msg.includes('rate limit')) {
    const apiErr = new Error('AI rate limit hit.');
    apiErr.code = 'AI_RATE_LIMIT';
    return apiErr;
  }
  if (msg.includes('403') || msg.includes('api key') || msg.includes('auth')) {
    const apiErr = new Error('Invalid AI credentials.');
    apiErr.code = 'AI_AUTH_ERROR';
    return apiErr;
  }
  if (msg.includes('timeout')) {
    const apiErr = new Error('AI response timed out.');
    apiErr.code = 'TIMEOUT';
    return apiErr;
  }
  const apiErr = new Error('AI generation failed.');
  apiErr.code = 'AI_ERROR';
  return apiErr;
}

module.exports = { callGeminiRoast, callGeminiBattle };
