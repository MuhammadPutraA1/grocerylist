import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("grocery.db");

export function initDB() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      qty TEXT,
      category TEXT,
      checked INTEGER
    );
  `);
}

export function getDB() {
  return db;
}