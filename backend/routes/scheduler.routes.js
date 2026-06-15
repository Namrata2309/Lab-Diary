const express = require('express');
const router = express.Router();

let schedulerReady = false;
let runNow = null;

try {
  const schedulerModule = require('../scripts/scheduler');
  runNow = schedulerModule.runNow;
  schedulerReady = true;
} catch (error) {
  console.warn('⚠️  Scheduler module not fully loaded:', error.message);
  console.warn('   Run: npm install (to install Playwright and node-cron)\n');
}

// ========================================
// MANUAL TRIGGER FOR SCRAPING
// ========================================

const syncHandler = async (req, res) => {

  if (!schedulerReady || !runNow) {
    return res.status(503).json({
      success: false,
      message: 'Scheduler not initialized',
      hint: 'Run "npm install" in the backend folder to install dependencies'
    });
  }

  try {

    console.log('📋 Manual callsheet sync requested...\n');

    const result = await runNow();

    if (result.success) {

      return res.json({
        success: true,
        message: 'Callsheet sync completed',
        data: result
      });

    } else {

      return res.status(500).json({
        success: false,
        message: 'Callsheet sync failed',
        error: result.error
      });

    }

  } catch (error) {

    console.error('Scheduler route error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to trigger callsheet sync',
      error: error.message
    });

  }

};

// Accept both GET and POST
router.get('/callsheet-sync', syncHandler);
router.post('/callsheet-sync', syncHandler);

module.exports = router;
