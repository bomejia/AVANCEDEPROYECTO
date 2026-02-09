const pool = require("../db");
const httpError = require("../httpError");

async function getAll(_req, res, next) {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, completed, created_at FROM tasks ORDER BY id DESC"
    );
    res.json({ ok: true, data: rows });
  } catch (e) {
    next(e);
  }
}

async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      "SELECT id, title, completed, created_at FROM tasks WHERE id = ?",
      [id]
    );
    if (rows.length === 0) return next(httpError(404, "No encontrada"));
    res.json({ ok: true, data: rows[0] });
  } catch (e) {
    next(e);
  }
}

async function create(req, res, next) {
  try {
    const { title } = req.body;

    const [result] = await pool.query(
      "INSERT INTO tasks (title, completed) VALUES (?, 0)",
      [title]
    );

    res.status(201).json({ ok: true, id: result.insertId });
  } catch (e) {
    next(e);
  }
}

async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { title, completed } = req.body;

    await pool.query(
      "UPDATE tasks SET title = ?, completed = ? WHERE id = ?",
      [title, completed ? 1 : 0, id]
    );

    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    await pool.query("DELETE FROM tasks WHERE id = ?", [id]);
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}

module.exports = { getAll, getOne, create, update, remove };
