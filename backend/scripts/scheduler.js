const cron = require('node-cron');
const { scrapeCallsheets } = require('./callsheetScraper');

// ========================================
// CALLSHEET SCHEDULER
// ========================================

let scheduledJob = null;

const startScheduler = (cronExpression = '0 */6 * * *') => {

  // Default: every 6 hours at minute 0
  // Format: second minute hour day month dayOfWeek
  // '0 */6 * * *' = at 0:00, 6:00, 12:00, 18:00 every day

  console.log('⏰ Starting callsheet scheduler...\n');

  console.log(`📅 Schedule: ${cronExpression}`);
  console.log('   (0 */6 * * * = every 6 hours)\n');

  scheduledJob = cron.schedule(cronExpression, async () => {

    console.log(`\n⏱️  Scheduled scrape triggered at ${new Date().toISOString()}`);

    try {

      const result = await scrapeCallsheets();

      if (!result.success) {
        console.error('❌ Scrape job failed:', result.error);
      }

    } catch (error) {

      console.error('❌ Scheduler error:', error.message);

    }

  });

  console.log('✅ Scheduler started successfully\n');

};

const stopScheduler = () => {

  if (scheduledJob) {

    scheduledJob.stop();
    console.log('⏸️  Scheduler stopped.');

  } else {

    console.log('⚠️  No active scheduler to stop.');

  }

};

const runNow = async () => {

  console.log('🚀 Manual scrape triggered...\n');

  try {

    const result = await scrapeCallsheets();

    return result;

  } catch (error) {

    console.error('❌ Manual scrape error:', error);

    return {
      success: false,
      error: error.message
    };

  }

};

module.exports = {
  startScheduler,
  stopScheduler,
  runNow
};
