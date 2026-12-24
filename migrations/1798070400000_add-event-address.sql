ALTER TABLE events
ADD COLUMN address text CHECK (char_length(btrim(address)) <= 120);

UPDATE events SET address = venue_name WHERE venue_name IS NOT NULL;
