import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('data/aquarium.db');

// SQLite leaves foreign keys switched off by default, so the constraint
// between event_dates and events would never be enforced without this.
db.run('PRAGMA foreign_keys = ON');

// Run a query and return all matching rows as a promise
export function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) reject(error);
      else resolve(rows);
    });
  });
}

// Run a query and return a single row
export function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) reject(error);
      else resolve(row);
    });
  });
}

// Run a statement that changes data and return the inserted row id
export function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (error) {
      if (error) reject(error);
      else resolve(this.lastID);
    });
  });
}

export default db;
