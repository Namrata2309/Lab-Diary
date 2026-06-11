const { chromium } = require('playwright');
const pool = require('../config/db');

// ========================================
// CALLSHEET SCRAPER
// ========================================

const CALLSHEET_URL = 'http://callsheet.gmrt.ncra.tifr.res.in/';

const scrapeCallsheets = async () => {

  let browser;

  try {

    console.log('🔍 Starting callsheet scrape...\n');

    // =====================================
    // LAUNCH BROWSER
    // =====================================

    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox']
    });

    const page = await browser.newPage();

    // =====================================
    // NAVIGATE TO CALLSHEET URL
    // =====================================

    console.log(`📡 Fetching: ${CALLSHEET_URL}`);

    await page.goto(CALLSHEET_URL, {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    // =====================================
    // WAIT FOR TABLE/LIST
    // =====================================

    await page.waitForSelector(
      'table, tbody, [class*="list"], [class*="table"]',
      { timeout: 10000 }
    );

    // =====================================
    // EXTRACT CALLSHEET CODES
    // =====================================

    const callsheets = await page.evaluate(() => {

      const codes = new Set();

      // Try multiple selectors to find callsheet codes

      // Selector 1: Check table rows
      const tableRows = document.querySelectorAll('table tbody tr');
      tableRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length > 0) {
          const code = cells[0]?.textContent?.trim();
          if (code && code.length > 0) {
            codes.add(code);
          }
        }
      });

      // Selector 2: Check list items with callsheet pattern
      const listItems = document.querySelectorAll(
        '[class*="callsheet"], [class*="entry"], [class*="item"]'
      );
      listItems.forEach(item => {
        const text = item.textContent?.match(
          /[A-Z0-9]+-\d+\/\d+/i
        );
        if (text) {
          codes.add(text[0]);
        }
      });

      // Selector 3: Check all text nodes for callsheet pattern
      const bodyText = document.body.innerText;
      const pattern = /[A-Z0-9]+-\d+\/\d+/gi;
      const matches = bodyText.match(pattern);
      if (matches) {
        matches.forEach(m => codes.add(m));
      }

      return Array.from(codes);

    });

    console.log(`✅ Found ${callsheets.length} callsheets\n`);

    // =====================================
    // CHECK FOR NEW CALLSHEETS
    // =====================================

    const newDiaries = [];

    for (const callsheetCode of callsheets) {

      try {

        const [existing] = await pool.query(
          `
          SELECT id
          FROM lab_diary
          WHERE callsheet_id = (
            SELECT id
            FROM callsheets
            WHERE callsheet_code = ?
          )
          LIMIT 1
          `,
          [callsheetCode]
        );

        if (existing.length === 0) {

          console.log(`📝 New callsheet detected: ${callsheetCode}`);

          // ===================================
          // CREATE STUB LAB DIARY
          // ===================================

          let callsheetId;

          const [callsheetCheck] = await pool.query(
            `SELECT id FROM callsheets WHERE callsheet_code = ?`,
            [callsheetCode]
          );

          if (callsheetCheck.length > 0) {

            callsheetId = callsheetCheck[0].id;

          } else {

            const [insertResult] = await pool.query(
              `
              INSERT INTO callsheets (callsheet_code, description)
              VALUES (?, ?)
              `,
              [
                callsheetCode,
                `Auto-created from web scraper on ${new Date().toISOString()}`
              ]
            );

            callsheetId = insertResult.insertId;

          }

          // Insert stub lab diary
          const [diaryResult] = await pool.query(
            `
            INSERT INTO lab_diary (
              callsheet_id,
              failure_description,
              investigation,
              solution,
              engineer_remark
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
              callsheetId,
              'Stub entry created by callsheet scraper. Awaiting unit reception.',
              '',
              '',
              'Auto-generated on ' + new Date().toISOString()
            ]
          );

          newDiaries.push({
            id: diaryResult.insertId,
            callsheet_code: callsheetCode
          });

        }

      } catch (error) {

        console.error(
          `❌ Error processing callsheet ${callsheetCode}:`,
          error.message
        );

      }

    }

    // =====================================
    // LOG RESULTS
    // =====================================

    console.log(`\n✨ Scrape Summary:`);
    console.log(`   Total callsheets: ${callsheets.length}`);
    console.log(`   New lab diaries created: ${newDiaries.length}`);

    if (newDiaries.length > 0) {
      console.log(`\n   Created diaries:`);
      newDiaries.forEach(d => {
        console.log(
          `   - Callsheet: ${d.callsheet_code} (Lab Diary ID: ${d.id})`
        );
      });
    }

    console.log(`\n✅ Scrape completed at ${new Date().toISOString()}\n`);

    return {
      success: true,
      totalCallsheets: callsheets.length,
      newDiariesCreated: newDiaries.length,
      newDiaries
    };

  } catch (error) {

    console.error('❌ SCRAPER ERROR:\n', error);

    return {
      success: false,
      error: error.message
    };

  } finally {

    if (browser) {
      await browser.close();
    }

  }

};

module.exports = {
  scrapeCallsheets
};
