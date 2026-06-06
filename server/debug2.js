require('dotenv').config({ path: './.env' });
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testListModels() {
  console.log("Testing Gemini API Key with fetch directly...");
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    console.log("Status:", response.status);
    if (data.error) {
      console.error("API Error:", data.error);
    } else {
      console.log("Models found:", data.models?.map(m => m.name).slice(0, 10));
    }
  } catch (err) {
    console.error("❌ Fetch Error:", err.message);
  }
}

testListModels();
