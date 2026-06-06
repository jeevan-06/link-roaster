const { createClient } = require('@supabase/supabase-js');
const WebSocket = require('ws');

let supabase = null;

function getClient() {
  if (!supabase) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;

    if (!url || !key) {
      throw new Error(
        'Supabase credentials missing. Set SUPABASE_URL and SUPABASE_SERVICE_KEY in .env'
      );
    }

    supabase = createClient(url, key, {
      auth: { persistSession: false },
      realtime: { transport: WebSocket }
    });
  }
  return supabase;
}

/**
 * Save a new roast to the database.
 */
async function saveRoast({ url, title, summary, roast, verdict, trust_score, roast_style, red_flags }) {
  const db = getClient();

  const { data, error } = await db
    .from('roasts')
    .insert([{
      url,
      title,
      summary,
      roast,
      verdict,
      trust_score,
      roast_style,
      red_flags: red_flags || []
    }])
    .select()
    .single();

  if (error) {
    console.error('[Supabase Insert Error]', error);
    throw new Error('Failed to save roast to database.');
  }

  return data;
}

/**
 * Fetch the latest roasts.
 */
async function getRoasts({ limit = 20, offset = 0 }) {
  const db = getClient();

  const { data, error, count } = await db
    .from('roasts')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    console.error('[Supabase Select Error]', error);
    throw new Error('Failed to fetch roasts from database.');
  }

  return { roasts: data || [], total: count || 0 };
}

/**
 * Get a single roast by ID.
 */
async function getRoastById(id) {
  const db = getClient();

  const { data, error } = await db
    .from('roasts')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return null;
  return data;
}

/**
 * Delete a roast by ID.
 */
async function deleteRoast(id) {
  const db = getClient();
  const { error } = await db.from('roasts').delete().eq('id', id);
  if (error) {
    console.error('[Supabase Delete Error]', error);
    throw new Error('Failed to delete roast.');
  }
  return true;
}

/**
 * Get overall stats.
 */
async function getStats() {
  const db = getClient();

  const { data, error } = await db
    .from('roasts')
    .select('trust_score, red_flags, created_at')
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) return { total: 0, avgTrust: 0, recent: null, commonFlag: null };

  const total = data.length;
  const avgTrust = Math.round(data.reduce((s, r) => s + (r.trust_score || 0), 0) / total);
  
  const recent = data[0];

  const flagCounts = {};
  data.forEach(r => {
    (r.red_flags || []).forEach(f => {
      flagCounts[f] = (flagCounts[f] || 0) + 1;
    });
  });
  
  const commonFlag = Object.entries(flagCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';

  return { total, avgTrust, recent, commonFlag };
}

/**
 * Search roasts by URL or title.
 */
async function searchRoasts(query) {
  const db = getClient();

  const { data, error } = await db
    .from('roasts')
    .select('*')
    .or(`url.ilike.%${query}%,title.ilike.%${query}%`)
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) return [];
  return data || [];
}

module.exports = { saveRoast, getRoasts, getRoastById, deleteRoast, getStats, searchRoasts };
