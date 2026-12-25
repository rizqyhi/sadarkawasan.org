CREATE TABLE kawasan (
  id          TEXT PRIMARY KEY,
  type        TEXT NOT NULL CHECK (type IN ('ca', 'sm', 'tn', 'thr', 'twa')),
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  area        TEXT NOT NULL,
  flora       TEXT NOT NULL,
  fauna       TEXT NOT NULL,
  location    TEXT NOT NULL,
  lat         REAL NOT NULL,
  lng         REAL NOT NULL,
  created_at  TEXT,
  updated_at  TEXT
);

CREATE TABLE kawasan_boundaries (
  kawasan_id TEXT NOT NULL REFERENCES kawasan (id) ON DELETE CASCADE,
  position   INTEGER NOT NULL,
  lat        REAL NOT NULL,
  lng        REAL NOT NULL,
  PRIMARY KEY (kawasan_id, position)
);

CREATE TABLE kawasan_contacts (
  kawasan_id TEXT NOT NULL REFERENCES kawasan (id) ON DELETE CASCADE,
  position   INTEGER NOT NULL,
  name       TEXT NOT NULL,
  address    TEXT NOT NULL,
  phone      TEXT NOT NULL,
  PRIMARY KEY (kawasan_id, position)
);

CREATE TABLE kawasan_sources (
  kawasan_id TEXT NOT NULL REFERENCES kawasan (id) ON DELETE CASCADE,
  position   INTEGER NOT NULL,
  source     TEXT NOT NULL,
  PRIMARY KEY (kawasan_id, position)
);

CREATE TABLE videos (
  id         TEXT PRIMARY KEY,
  title      TEXT NOT NULL,
  url        TEXT NOT NULL,
  created_at TEXT,
  updated_at TEXT
);

CREATE TABLE media_feeds (
  shortcode    TEXT PRIMARY KEY,
  instagram_id TEXT NOT NULL,
  type         TEXT NOT NULL,
  timestamp    INTEGER NOT NULL,
  image_url    TEXT NOT NULL,
  caption      TEXT NOT NULL
);
