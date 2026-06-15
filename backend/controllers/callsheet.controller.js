const pool = require('../config/db');

const getCallsheets = async (req, res) => {

  try {

    const [callsheets] = await pool.query(`
      SELECT
        c.id,
        c.callsheet_code,
        c.description,
        c.created_at,
        c.is_received_in_lab,
        c.received_at,
        ld.id AS lab_diary_id,
        ld.status AS diary_status
      FROM callsheets c
      LEFT JOIN lab_diary ld
        ON ld.callsheet_id = c.id
      ORDER BY c.created_at DESC
    `);

    res.json({
      success: true,
      data: callsheets
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const receiveCallsheet = async (req, res) => {

  const connection = await pool.getConnection();

  try {

    await connection.beginTransaction();

    const { id } = req.params;
    const { engineer_id } = req.body;

    await connection.query(
      `
      UPDATE callsheets
      SET
        is_received_in_lab = 1,
        received_at = NOW()
      WHERE id = ?
      `,
      [id]
    );

    const [result] = await connection.query(
      `
      INSERT INTO lab_diary
      (
        callsheet_id,
        engineer_id,
        status
      )
      VALUES
      (
        ?,
        ?,
        'RECEIVED'
      )
      `,
      [id, engineer_id]
    );

    await connection.commit();

    res.json({
      success: true,
      labDiaryId: result.insertId
    });

  } catch (error) {

    await connection.rollback();

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  } finally {

    connection.release();

  }

};

module.exports = {
  getCallsheets,
  receiveCallsheet
};