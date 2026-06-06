-- Drop old table if exists to start fresh
DROP TABLE IF EXISTS roasts;

-- Create the roasts table with new schema
CREATE TABLE roasts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  roast TEXT NOT NULL,
  verdict TEXT NOT NULL,
  trust_score INTEGER NOT NULL DEFAULT 50,
  roast_style TEXT NOT NULL DEFAULT 'Funny',
  red_flags JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indices for performance and search
CREATE INDEX idx_roasts_created_at ON roasts(created_at DESC);
CREATE INDEX idx_roasts_url ON roasts(url);
CREATE INDEX idx_roasts_trust_score ON roasts(trust_score DESC);

-- View counter procedure (Optional but good to keep)
CREATE OR REPLACE FUNCTION increment_views(roast_id UUID)
RETURNS void AS $$
BEGIN
  -- We removed views from schema, but keeping procedure signature in case
  -- If we add view_count later:
  -- UPDATE roasts SET view_count = view_count + 1 WHERE id = roast_id;
END;
$$ LANGUAGE plpgsql;
