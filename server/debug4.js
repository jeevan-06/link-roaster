require('dotenv').config({ path: './.env' });
const { createClient } = require('@supabase/supabase-js');
const WebSocket = require('ws');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false },
  realtime: { transport: WebSocket }
});

supabase.from('roasts').select('url, title, created_at').order('created_at', { ascending: false }).limit(5).then(({data, error}) => {
  console.log("Recent Roasts:", data);
});
