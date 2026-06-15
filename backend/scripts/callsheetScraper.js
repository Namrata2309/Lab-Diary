const { chromium } = require('playwright');
const pool = require('../config/db');

const CALLSHEET_URL =
  'http://callsheet.gmrt.ncra.tifr.res.in/slide_5.php';

const scrapeCallsheets = async () => {

  let browser;

  try {

    console.log('\n🔍 Starting callsheet scrape...\n');

    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox']
    });

    const page = await browser.newPage();

    console.log(`📡 Fetching: ${CALLSHEET_URL}`);

    await page.goto(CALLSHEET_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });

    await page.waitForTimeout(3000);

    console.log(`📄 Page Title: ${await page.title()}`);

    // =====================================
    // EXTRACT CALLSHEET IDS
    // Format: 2026.0703
    // =====================================

    const callsheets = await page.evaluate(() => {

      const text = document.body.innerText;

      const matches =
        text.match(/\b\d{4}\.\d{4}\b/g) || [];

      return [...new Set(matches)];

    });

    console.log('\n===== CALLSHEETS FOUND =====');
    console.log(callsheets);

    console.log(`\n✅ Found ${callsheets.length} callsheets\n`);

    let newCallsheets = 0;

    // =====================================
    // STORE NEW CALLSHEETS
    // =====================================

    for (const callsheetCode of callsheets) {

      try {

        const [existing] = await pool.query(
          `
          SELECT id
          FROM callsheets
          WHERE callsheet_code = ?
          LIMIT 1
          `,
          [callsheetCode]
        );

        if (existing.length === 0) {

          await pool.query(
            `
            INSERT INTO callsheets
            (
              callsheet_code,
              is_received_in_lab
            )
            VALUES
            (
              ?,
              FALSE
            )
            `,
            [callsheetCode]
          );

          newCallsheets++;

          console.log(
            `✅ Added Callsheet: ${callsheetCode}`
          );

        } else {

          console.log(
            `ℹ️ Already Exists: ${callsheetCode}`
          );

        }

      } catch (err) {

        console.error(
          `❌ Error storing ${callsheetCode}:`,
          err.message
        );

      }

    }

    console.log('\n========================');
    console.log('SCRAPE SUMMARY');
    console.log('========================');
    console.log(`Total Found : ${callsheets.length}`);
    console.log(`New Added   : ${newCallsheets}`);

    return {
      success: true,
      totalCallsheets: callsheets.length,
      newCallsheetsAdded: newCallsheets,
      callsheets
    };

  } catch (error) {

    console.error('\n❌ SCRAPER ERROR');
    console.error(error);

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