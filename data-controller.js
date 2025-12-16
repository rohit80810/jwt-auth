import { pool } from "./db.js";

// ---------------- GET DATA -----------------
export const getNotes = async (req, res) => {
  try {
    const userId = req.user;

    const result = await pool.query(
      "SELECT * FROM notes WHERE user_id=$1 ORDER BY created_at DESC",
      [userId]
    );

    return res.json({
      data: result.rows,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ---------------- INSERT DATA -----------------
export const addNote = async (req, res) => {
  try {
    const userId = req.user;
    const { title, description } = req.body;

    const result = await pool.query(
      `INSERT INTO notes (user_id, title, description)
       VALUES ($1, $2, $3) RETURNING *`,
      [userId, title, description]
    );

    return res.status(201).json({
      message: "Note added successfully",
      data: result.rows[0],
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};