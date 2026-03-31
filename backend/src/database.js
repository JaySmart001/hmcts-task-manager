const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

let db;
let dbPath;

/**
 * Initialise the SQLite database and create the tasks table if it does not exist.
 * Pass ':memory:' for an in-memory database (useful for testing).
 */
async function initialise(filePath) {
  const SQL = await initSqlJs();
  dbPath = filePath || path.join(__dirname, '..', 'data', 'tasks.db');

  if (dbPath !== ':memory:') {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(dbPath)) {
      const buffer = fs.readFileSync(dbPath);
      db = new SQL.Database(buffer);
    } else {
      db = new SQL.Database();
    }
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'TODO',
      due_date TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  return db;
}

function getDb() {
  if (!db) {
    throw new Error('Database has not been initialised. Call initialise() first.');
  }
  return db;
}

/** Persist the in-memory database to disk (no-op for :memory:). */
function save() {
  if (db && dbPath && dbPath !== ':memory:') {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}

function close() {
  if (db) {
    save();
    db.close();
    db = undefined;
  }
}

module.exports = { initialise, getDb, save, close };
