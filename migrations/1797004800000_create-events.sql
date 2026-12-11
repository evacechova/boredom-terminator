CREATE TABLE events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 100),
  category text NOT NULL CHECK (
    category IN (
      'random_play_dance',
      'cover_shoot',
      'dance_class',
      'festival',
      'party',
      'fan_event',
      'concert',
      'store_event'
    )
  ),
  city text NOT NULL DEFAULT 'Praha' CHECK (city = 'Praha'),
  latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  starts_at timestamptz NOT NULL CHECK (isfinite(starts_at)),
  ends_at timestamptz NOT NULL CHECK (isfinite(ends_at)),
  description text CHECK (char_length(description) <= 500),
  source_url text CHECK (
    char_length(source_url) <= 2048 AND source_url ~* '^https?://[^[:space:]]+$'
  ),
  venue_name text CHECK (char_length(btrim(venue_name)) <= 120),
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP CHECK (isfinite(created_at)),
  CONSTRAINT events_end_after_start CHECK (ends_at > starts_at)
);
