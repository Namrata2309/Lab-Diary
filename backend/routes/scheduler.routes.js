const express = require('express');
const router = express.Router();

const {
  runNow
} = require('../scripts/scheduler');

// ========================================
// MANUAL TRIGGER FOR SCRAPING
// ========================================

router.post('/callsheet-sync', async (req, res) => {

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

});

module.exports = router;
