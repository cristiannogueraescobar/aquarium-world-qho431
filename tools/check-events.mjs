import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('data/aquarium.db');

db.all(
  `SELECT event_date, strftime('%w', event_date) AS dow
   FROM events WHERE slug = 'behind-the-glass' LIMIT 5`,
  (error, rows) => {
    console.log(rows);
    db.close();
  }
);