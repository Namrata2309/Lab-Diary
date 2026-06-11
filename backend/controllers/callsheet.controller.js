const pool = require('../config/db');

exports.getCallsheets = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM callsheets ORDER BY id DESC'
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};