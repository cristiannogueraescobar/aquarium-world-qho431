DROP TABLE IF EXISTS species;
DROP TABLE IF EXISTS zones;

CREATE TABLE zones (
  id            INTEGER PRIMARY KEY,
  name          TEXT    NOT NULL,
  slug          TEXT    NOT NULL UNIQUE,
  danger_level  INTEGER NOT NULL,
  tagline       TEXT    NOT NULL,
  description   TEXT    NOT NULL,
  image         TEXT    NOT NULL
);

CREATE TABLE species (
  id               INTEGER PRIMARY KEY,
  zone_id          INTEGER NOT NULL,
  common_name      TEXT    NOT NULL,
  slug             TEXT    NOT NULL UNIQUE,
  scientific_name  TEXT    NOT NULL,
  iucn_status      TEXT    NOT NULL,
  summary          TEXT    NOT NULL,
  description      TEXT    NOT NULL,
  feared           TEXT    NOT NULL,
  reality          TEXT    NOT NULL,
  habitat_note     TEXT    NOT NULL,
  image            TEXT    NOT NULL,
  FOREIGN KEY (zone_id) REFERENCES zones(id)
);

DROP TABLE IF EXISTS contact_messages;

CREATE TABLE contact_messages (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  subject     TEXT NOT NULL,
  message     TEXT NOT NULL,
  sent_at     TEXT NOT NULL DEFAULT (datetime('now'))
);

DROP TABLE IF EXISTS events;

CREATE TABLE events (
  id           INTEGER PRIMARY KEY,
  slug         TEXT NOT NULL,
  title        TEXT NOT NULL,
  category     TEXT NOT NULL,
  event_date   TEXT NOT NULL,
  description  TEXT NOT NULL,
  image        TEXT
);

CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_events_slug ON events(slug);