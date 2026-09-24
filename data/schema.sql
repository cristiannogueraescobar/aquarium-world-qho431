DROP TABLE IF EXISTS experiences;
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

DROP TABLE IF EXISTS experiences;

/* What a visitor can actually do in each zone: tanks, interactive
   installations and hands-on displays. One zone has many experiences. */
CREATE TABLE experiences (
  id           INTEGER PRIMARY KEY,
  zone_id      INTEGER NOT NULL,
  name         TEXT    NOT NULL,
  kind         TEXT    NOT NULL,
  description  TEXT    NOT NULL,
  FOREIGN KEY (zone_id) REFERENCES zones(id)
);

CREATE INDEX idx_experiences_zone ON experiences(zone_id);

DROP TABLE IF EXISTS faqs;

/* Questions shown on the FAQ page, in the order the aquarium wants them */
CREATE TABLE faqs (
  id        INTEGER PRIMARY KEY,
  position  INTEGER NOT NULL,
  question  TEXT    NOT NULL,
  answer    TEXT    NOT NULL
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

DROP TABLE IF EXISTS event_dates;
DROP TABLE IF EXISTS events;

/* One row per event: the details that never change between dates */
CREATE TABLE events (
  id           INTEGER PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  category     TEXT NOT NULL,
  description  TEXT NOT NULL,
  image        TEXT NOT NULL
);

/* One row per occurrence: a weekly event has 52 of these a year */
CREATE TABLE event_dates (
  id          INTEGER PRIMARY KEY,
  event_id    INTEGER NOT NULL,
  event_date  TEXT    NOT NULL,
  FOREIGN KEY (event_id) REFERENCES events(id),
  UNIQUE (event_id, event_date)
);

CREATE INDEX idx_event_dates_date ON event_dates(event_date);
CREATE INDEX idx_events_slug ON events(slug);
