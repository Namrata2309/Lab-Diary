const pool = require('../config/db');

exports.getSystems = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM systems');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSubsystems = async (req, res) => {
  try {
    const { systemId } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM subsystems WHERE system_id=?',
      [systemId]
    );

    res.json(rows);
    } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPiusBySystem = async (req, res) => {

  try {

    const { systemId } = req.params;

    const [rows] = await pool.query(
      `
      SELECT *
      FROM pius
      WHERE system_id = ?
      AND subsystem_id IS NULL
      ORDER BY name
      `,
      [systemId]
    );

    res.json(rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.getPiusBySubsystem = async (req, res) => {

  try {

    const { subsystemId } = req.params;

    const [rows] = await pool.query(
      `
      SELECT *
      FROM pius
      WHERE subsystem_id = ?
      ORDER BY name
      `,
      [subsystemId]
    );

    res.json(rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.getUnitsCards = async (req, res) => {
  try {
    const { piuId } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM units_cards WHERE piu_id=?',
      [piuId]
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getComponents = async (req, res) => {
  try {
    const { unitCardId } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM components WHERE unit_card_id=?',
      [unitCardId]
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getParameters = async (req, res) => {
  try {
    const { componentId } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM component_parameters WHERE component_id=?',
      [componentId]
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD OTHER OPTION APIs

exports.addSystem = async (req, res) => {
  try {
    const { name, code } = req.body;

    const [result] = await pool.query(
      'INSERT INTO systems(name, code, is_custom) VALUES (?, ?, TRUE)',
      [name, code]
    );

    res.json({
      message: 'System added',
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.addSubsystem = async (req, res) => {
  try {
    const { system_id, name, code } = req.body;

    const [result] = await pool.query(
      'INSERT INTO subsystems(system_id, name, code, is_custom) VALUES (?, ?, ?, TRUE)',
      [system_id, name, code]
    );

    res.json({
      message: 'Subsystem added',
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.addPiu = async (req, res) => {

  try {

    const {
      system_id,
      subsystem_id,
      name,
      code
    } = req.body;

    const [result] = await pool.query(
      `
      INSERT INTO pius(
        system_id,
        subsystem_id,
        name,
        code,
        is_custom
      )
      VALUES (?, ?, ?, ?, TRUE)
      `,
      [
        system_id,
        subsystem_id || null,
        name,
        code
      ]
    );

    res.json({
      message: 'PIU added',
      id: result.insertId
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};
exports.addUnitCard = async (req, res) => {
  try {
    const { piu_id, type, name, code } = req.body;

    const [result] = await pool.query(
      'INSERT INTO units_cards(piu_id, type, name, code, is_custom) VALUES (?, ?, ?, ?, TRUE)',
      [piu_id, type, name, code]
    );

    res.json({
      message: 'Unit/Card added',
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.addComponent = async (req, res) => {
  try {
    const { unit_card_id, name, code } = req.body;

    const [result] = await pool.query(
      'INSERT INTO components(unit_card_id, name, code, is_custom) VALUES (?, ?, ?, TRUE)',
      [unit_card_id, name, code]
    );

    res.json({
      message: 'Component added',
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};