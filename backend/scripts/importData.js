const fs = require('fs');
const path = require('path');
const pool = require('../config/db');


// ================= READ FILE =================

const readFile = (filename) => {

  const filePath = path.join(__dirname, '../data', filename);

  const data = fs.readFileSync(filePath, 'utf8');

  return data
    .split('\n')
    .filter(row => row.trim());

};


// ================= IMPORT SYSTEMS =================

const importSystems = async () => {

  const rows = readFile('systems.txt');

  for (const row of rows) {

    const [name, code] = row.split(',');

    await pool.query(
      `
      INSERT INTO systems(
        name,
        code
      )
      VALUES (?, ?)
      `,
      [
        name.trim(),
        code.trim()
      ]
    );

  }

  console.log('✅ Systems Imported');

};


// ================= IMPORT SUBSYSTEMS =================

const importSubsystems = async () => {

  const rows = readFile('subsystems.txt');

  for (const row of rows) {

    const [system_id, name, code] = row.split(',');

    await pool.query(
      `
      INSERT INTO subsystems(
        system_id,
        name,
        code
      )
      VALUES (?, ?, ?)
      `,
      [
        system_id.trim(),
        name.trim(),
        code.trim()
      ]
    );

  }

  console.log('✅ Subsystems Imported');

};


// ================= IMPORT PIUS =================

const importPius = async () => {

  const rows = readFile('pius.txt');

  for (const row of rows) {

    const [
      system_id,
      subsystem_id,
      name,
      code
    ] = row.split(',');

    await pool.query(
      `
      INSERT INTO pius(
        system_id,
        subsystem_id,
        name,
        code
      )
      VALUES (?, ?, ?, ?)
      `,
      [
        system_id.trim(),

        subsystem_id && subsystem_id.trim() !== ''
          ? subsystem_id.trim()
          : null,

        name.trim(),
        code.trim()
      ]
    );

  }

  console.log('✅ PIUs Imported');

};


// ================= IMPORT UNITS/CARDS =================

const importUnitsCards = async () => {

  const rows = readFile('units_cards.txt');

  for (const row of rows) {

    const [
      piu_id,
      type,
      name,
      code
    ] = row.split(',');

    await pool.query(
      `
      INSERT INTO units_cards(
        system_id,
        subsystem_id,
        piu_id,
        type,
        name,
        code
      )
      VALUES (
        (
          SELECT system_id
          FROM pius
          WHERE id = ?
        ),

        (
          SELECT subsystem_id
          FROM pius
          WHERE id = ?
        ),

        ?,
        ?,
        ?,
        ?
      )
      `,
      [
        piu_id.trim(),
        piu_id.trim(),

        piu_id.trim(),

        type.trim(),

        name.trim(),

        code.trim()
      ]
    );

  }

  console.log('✅ Units/Cards Imported');

};


// ================= IMPORT COMPONENTS =================

const importComponents = async () => {

  const rows = readFile('components.txt');

  for (const row of rows) {

    const [
      unit_card_id,
      name,
      code
    ] = row.split(',');

    await pool.query(
      `
      INSERT INTO components(
        unit_card_id,
        name,
        code
      )
      VALUES (?, ?, ?)
      `,
      [
        unit_card_id.trim(),
        name.trim(),
        code.trim()
      ]
    );

  }

  console.log('✅ Components Imported');

};


// ================= IMPORT PARAMETERS == ===============

const importParameters = async () => {

  const rows = readFile('parameters.txt');

  for (const row of rows) {

    const [
      component_id,
      parameter_name,
      unit
    ] = row.split(',');

    await pool.query(
      `
      INSERT INTO component_parameters(
        component_id,
        parameter_name,
        unit
      )
      VALUES (?, ?, ?)
      `,
      [
        component_id.trim(),
        parameter_name.trim(),
        unit.trim()
      ]
    );

  }

  console.log('✅ Parameters Imported');

};


// ================= MAIN FUNCTION =================

const importAllData = async () => {

  try {

    console.log('🚀 Starting Import...\n');

    await importSystems();

    await importSubsystems();

    await importPius();

    await importUnitsCards();

    await importComponents();

    await importParameters();

    console.log('\n🎉 ALL DATA IMPORTED SUCCESSFULLY');

    process.exit();

  } catch (error) {

    console.error('\n❌ IMPORT ERROR:\n');

    console.error(error);

    process.exit(1);

  }

};

importAllData();