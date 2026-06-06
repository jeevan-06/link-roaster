require('dotenv').config({ path: './.env' });
const { createClient } = require('@supabase/supabase-js');
const WebSocket = require('ws');

try {
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, {
    auth: { persistSession: false },
    // Let's try realtime transport option
    realtime: { transport: WebSocket }
  });
  
  supabase.from('roasts').select('id').limit(1).then(() => {
    console.log("Supabase works with realtime transport WebSocket!");
  }).catch(err => {
    console.error("Query error:", err);
  });
} catch(err) {
  console.error("Init error:", err);
}
