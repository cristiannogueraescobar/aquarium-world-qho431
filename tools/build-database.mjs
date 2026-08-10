import sqlite3 from 'sqlite3';
import { readFile } from 'fs/promises';

const schema = await readFile('data/schema.sql', 'utf8');
const db = new sqlite3.Database('data/aquarium.db');

db.exec(schema, (error) => {
  if (error) {
    console.error('Could not create the tables:', error.message);
  } else {
    console.log('Tables created in data/aquarium.db');
  }
  db.close();
});