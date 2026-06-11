const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const callsheetRoutes = require('./routes/callsheet.routes');
const hierarchyRoutes = require('./routes/hierarchy.routes');
const labDiaryRoutes = require('./routes/labDiary.routes');
const failureClassificationRoutes = require(
  './routes/failureClassification.routes'
);
const reliabilityCategoryRoutes = require(
  './routes/reliabilityCategory.routes'
);
const engineerRoutes = require('./routes/engineers.routes');
const schedulerRoutes = require('./routes/scheduler.routes');
const { startScheduler } = require('./scripts/scheduler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

app.use('/api/callsheets', callsheetRoutes);
app.use('/api/hierarchy', hierarchyRoutes);
app.use('/api/lab-diary', labDiaryRoutes);


app.use(
  '/api/failure-classifications',
  failureClassificationRoutes
);

app.use(
  '/api/reliability-categories',
  reliabilityCategoryRoutes
);

app.use('/api/engineers', engineerRoutes);

app.use('/api/scheduler', schedulerRoutes);

app.listen(process.env.PORT, () => {
  console.log(`\n🚀 Server running on port ${process.env.PORT}`);

  // =========================================
  // START CALLSHEET SCRAPER SCHEDULER
  // =========================================
  // Runs every 6 hours: 0:00, 6:00, 12:00, 18:00
  startScheduler('0 */6 * * *');

  console.log('\n✅ All services initialized\n');
});