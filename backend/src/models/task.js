const { v4: uuidv4 } = require('uuid');
const { getDb, save } = require('../database');

const VALID_STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'];

class Task {
  /**
   * Convert a sql.js row array to an object.
   */
  static _rowToObject(columns, values) {
    if (!values) return undefined;
    const obj = {};
    columns.forEach((col, i) => {
      obj[col] = values[i];
    });
    return obj;
  }

  /**
   * Run a SELECT and return all rows as objects.
   */
  static _queryAll(sql, params = []) {
    const db = getDb();
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const results = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      results.push(row);
    }
    stmt.free();
    return results;
  }

  /**
   * Run a SELECT and return the first row as an object (or undefined).
   */
  static _queryOne(sql, params = []) {
    const db = getDb();
    const stmt = db.prepare(sql);
    stmt.bind(params);
    let result;
    if (stmt.step()) {
      result = stmt.getAsObject();
    }
    stmt.free();
    return result;
  }

  /**
   * Create a new task and persist it to the database.
   */
  static create({ title, description = null, status = 'TODO', due_date }) {
    const db = getDb();
    const id = uuidv4();
    const now = new Date().toISOString();

    db.run(
      `INSERT INTO tasks (id, title, description, status, due_date, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, title, description, status, due_date, now, now]
    );
    save();
    return this.findById(id);
  }

  /**
   * Find a task by its unique ID.
   */
  static findById(id) {
    return this._queryOne('SELECT * FROM tasks WHERE id = ?', [id]);
  }

  /**
   * Return every task, ordered by due date ascending.
   */
  static findAll() {
    return this._queryAll('SELECT * FROM tasks ORDER BY due_date ASC');
  }

  /**
   * Update a task's status.
   */
  static updateStatus(id, status) {
    const db = getDb();
    const now = new Date().toISOString();
    const existing = this.findById(id);
    if (!existing) return undefined;

    db.run(
      'UPDATE tasks SET status = ?, updated_at = ? WHERE id = ?',
      [status, now, id]
    );
    save();
    return this.findById(id);
  }

  /**
   * Update any editable fields on a task.
   */
  static update(id, data) {
    const db = getDb();
    const existing = this.findById(id);
    if (!existing) return undefined;

    const title = data.title ?? existing.title;
    const description = data.description !== undefined ? data.description : existing.description;
    const status = data.status ?? existing.status;
    const due_date = data.due_date ?? existing.due_date;
    const now = new Date().toISOString();

    db.run(
      `UPDATE tasks SET title = ?, description = ?, status = ?, due_date = ?, updated_at = ?
       WHERE id = ?`,
      [title, description, status, due_date, now, id]
    );
    save();
    return this.findById(id);
  }

  /**
   * Delete a task by ID.
   */
  static delete(id) {
    const db = getDb();
    const existing = this.findById(id);
    if (!existing) return false;

    db.run('DELETE FROM tasks WHERE id = ?', [id]);
    save();
    return true;
  }
}

Task.VALID_STATUSES = VALID_STATUSES;

module.exports = Task;
