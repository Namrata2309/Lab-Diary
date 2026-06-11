const pool = require('../config/db');


// ======================================================
// CREATE LAB DIARY
// ======================================================

exports.createLabDiary = async (req, res) => {

  let connection;

  try {

    // ==========================================
    // GET CONNECTION
    // ==========================================

    connection = await pool.getConnection();

    await connection.beginTransaction();


    // ==========================================
    // EXTRACT DATA
    // ==========================================

    const {

      callsheet_id,

      system_id,

      subsystem_id,

      piu_id,

      unit_card_id,

      component_id,

      failure_description,

      investigation,

      solution,

      failure_classification_id,

      reliability_category_id,

      engineer_id,

      engineer_remark,

      component_values

    } = req.body;

    const parsedComponentValues =
      typeof component_values === 'string'
        ? JSON.parse(component_values)
        : component_values;


    // ==========================================
    // INSERT LAB DIARY
    // ==========================================

    const [labResult] = await connection.query(
      `
      INSERT INTO lab_diary (

        callsheet_id,

        system_id,

        subsystem_id,

        piu_id,

        unit_card_id,

        component_id,

        failure_description,

        investigation,

        solution,

        failure_classification_id,

        reliability_category_id,

        engineer_id,

        engineer_remark

      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [

        callsheet_id,

        system_id,

        subsystem_id || null,

        piu_id || null,

        unit_card_id,

        component_id,

        failure_description,

        investigation,

        solution,

        failure_classification_id || null,

        reliability_category_id || null,

        engineer_id || null,

        engineer_remark

      ]
    );


    // ==========================================
    // GET INSERTED ID
    // ==========================================

    const labDiaryId = labResult.insertId;


    // ==========================================
    // INSERT COMPONENT VALUES
    // ==========================================

    if (
      parsedComponentValues &&
      parsedComponentValues.length > 0
    ) {

      for (const item of parsedComponentValues) {

        await connection.query(
          `
          INSERT INTO component_values (

            lab_diary_id,

            parameter_id,

            value

          )
          VALUES (?, ?, ?)
          `,
          [
            labDiaryId,
            item.parameter_id,
            item.value
          ]
        );

      }

    }


    // ==========================================
    // INSERT IMAGE RECORDS
    // ==========================================

    const investigationFiles =
      req.files?.investigation_images || [];
    const solutionFiles =
      req.files?.solution_images || [];

    const imageInserts = [];

    for (const file of investigationFiles) {
      imageInserts.push([
        labDiaryId,
        'INVESTIGATION',
        `/uploads/lab-diary/${file.filename}`
      ]);
    }

    for (const file of solutionFiles) {
      imageInserts.push([
        labDiaryId,
        'SOLUTION',
        `/uploads/lab-diary/${file.filename}`
      ]);
    }

    if (imageInserts.length > 0) {
      await connection.query(
        `
        INSERT INTO lab_diary_images (
          lab_diary_id,
          kind,
          url
        )
        VALUES ?
        `,
        [imageInserts]
      );
    }

    // ==========================================
    // COMMIT
    // ==========================================

    await connection.commit();


    // ==========================================
    // SUCCESS RESPONSE
    // ==========================================

    res.status(201).json({

      success: true,

      message: 'Lab diary created successfully',

      lab_diary_id: labDiaryId

    });

  } catch (error) {


    // ==========================================
    // ROLLBACK
    // ==========================================

    if (connection) {

      await connection.rollback();

    }

    console.error(
      'Create Lab Diary Error:',
      error
    );

    res.status(500).json({

      success: false,

      message: 'Failed to create lab diary',

      error: error.message

    });

  } finally {


    // ==========================================
    // RELEASE CONNECTION
    // ==========================================

    if (connection) {

      connection.release();

    }

  }

};


// ======================================================
// GET ALL LAB DIARIES
// ======================================================

exports.getAllLabDiaries = async (req, res) => {

  try {

    const [rows] = await pool.query(
      `
      SELECT

        ld.*,

        c.callsheet_code,

        s.name AS system_name,
        s.code AS system_code,

        ss.name AS subsystem_name,
        ss.code AS subsystem_code,

        p.name AS piu_name,
        p.code AS piu_code,

        uc.name AS unit_name,
        uc.code AS unit_code,

        comp.name AS component_name,
        comp.code AS component_code,

        fc.name AS failure_classification_name,

        rc.name AS reliability_category_name,
        rc.code AS reliability_category_code,

        eng.name AS engineer_name,
        eng.employee_code AS engineer_code

      FROM lab_diary ld

      LEFT JOIN callsheets c
      ON ld.callsheet_id = c.id

      LEFT JOIN systems s
      ON ld.system_id = s.id

      LEFT JOIN subsystems ss
      ON ld.subsystem_id = ss.id

      LEFT JOIN pius p
      ON ld.piu_id = p.id

      LEFT JOIN units_cards uc
      ON ld.unit_card_id = uc.id

      LEFT JOIN components comp
      ON ld.component_id = comp.id

      LEFT JOIN failure_classifications fc
      ON ld.failure_classification_id = fc.id

      LEFT JOIN reliability_categories rc
      ON ld.reliability_category_id = rc.id

      LEFT JOIN engineers eng
      ON ld.engineer_id = eng.id

      ORDER BY ld.id DESC
      `
    );

    res.json(rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

};


// ======================================================
// GET LAB DIARY DETAILS
// ======================================================

exports.getLabDiaryDetails = async (req, res) => {

  try {

    const { id } = req.params;

    const [rows] = await pool.query(
      `
      SELECT

        ld.*,

        c.callsheet_code,

        s.name AS system_name,
        s.code AS system_code,

        ss.name AS subsystem_name,
        ss.code AS subsystem_code,

        p.name AS piu_name,
        p.code AS piu_code,

        uc.name AS unit_name,
        uc.code AS unit_code,

        comp.name AS component_name,
        comp.code AS component_code,

        fc.name AS failure_classification_name,

        rc.name AS reliability_category_name,
        rc.code AS reliability_category_code,

        eng.name AS engineer_name,
        eng.employee_code AS engineer_code

      FROM lab_diary ld

      LEFT JOIN callsheets c
      ON ld.callsheet_id = c.id

      LEFT JOIN systems s
      ON ld.system_id = s.id

      LEFT JOIN subsystems ss
      ON ld.subsystem_id = ss.id

      LEFT JOIN pius p
      ON ld.piu_id = p.id

      LEFT JOIN units_cards uc
      ON ld.unit_card_id = uc.id

      LEFT JOIN components comp
      ON ld.component_id = comp.id

      LEFT JOIN failure_classifications fc
      ON ld.failure_classification_id = fc.id

      LEFT JOIN reliability_categories rc
      ON ld.reliability_category_id = rc.id

      LEFT JOIN engineers eng
      ON ld.engineer_id = eng.id

      WHERE ld.id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        error: 'Lab diary not found'
      });
    }

    const [images] = await pool.query(
      `
      SELECT kind, url
      FROM lab_diary_images
      WHERE lab_diary_id = ?
      ORDER BY id ASC
      `,
      [id]
    );

    const [parameters] = await pool.query(
      `
      SELECT
        cv.id,
        cv.parameter_id,
        cp.parameter_name,
        cp.unit,
        cv.value
      FROM component_values cv
      LEFT JOIN component_parameters cp
      ON cv.parameter_id = cp.id
      WHERE cv.lab_diary_id = ?
      ORDER BY cv.id ASC
      `,
      [id]
    );

    const groupedImages = {
      investigation: [],
      solution: []
    };

    for (const image of images) {
      if (image.kind === 'INVESTIGATION') {
        groupedImages.investigation.push(image.url);
      }

      if (image.kind === 'SOLUTION') {
        groupedImages.solution.push(image.url);
      }
    }

    return res.json({
      entry: rows[0],
      images: groupedImages,
      parameters
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: error.message
    });

  }

};