require('dotenv').config({ path: './.env' });
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { createClient } = require('@supabase/supabase-js');

async function testGemini() {
  console.log("Testing Gemini API Key...");
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    await model.generateContent("Say hi");
    console.log("✅ Gemini works!");
  } catch (err) {
    console.error("❌ Gemini Error:", err.message);
  }
}

async function testSupabase() {
  console.log("Testing Supabase...");
  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
    const { data, error } = await supabase.from('roasts').select('id').limit(1);
    if (error) {
      console.error("❌ Supabase Error:", error.message);
    } else {
      console.log("✅ Supabase works!");
    }
  } catch (err) {
    console.error("❌ Supabase Catch Error:", err.message);
  }
}

async function main() {
  await testGemini();
  await testSupabase();
}

main();
