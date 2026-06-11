const express = require('express');
const router = express.Router();

const pool = require('../config/db');

router.get('/', async (req, res) => {

  try {

    const [rows] = await pool.query(
      `
      SELECT *
      FROM reliability_categories
      ORDER BY priority_level, name
      `
    );

    res.json(rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

module.exports = router;
