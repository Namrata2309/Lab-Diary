# Lab Diary - GMRT Demo Project

A full-stack web application for managing lab diary entries, callsheets, and component failure investigations in the GMRT (Giant Metrewave Radio Telescope) system.

## 📋 Project Overview

The Lab Diary application allows engineers to:
- Track and manage callsheet entries
- Record component failures and investigations
- Document failures across the system hierarchy (Systems → Subsystems → PIUs → Units/Cards → Components)
- Classify failures and assign reliability categories
- Import and manage system configuration data

## 🏗️ Tech Stack

### Backend
- **Runtime**: Node.js (CommonJS)
- **Framework**: Express.js
- **Database**: MySQL 2
- **Task Scheduling**: node-cron
- **File Upload**: Multer
- **Environment Management**: dotenv
- **Browser Automation**: Playwright

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router DOM

## 📁 Project Structure

```
Lab-Diary/
├── backend/                    # Express.js server
│   ├── config/
│   │   └── db.js             # MySQL connection pool
│   ├── controllers/           # Route handlers
│   │   ├── callsheet.controller.js
│   │   ├── hierarchy.controller.js
│   │   └── labDiary.controller.js
│   ├── routes/               # API route definitions
│   ├── models/
│   │   └── queries.sql       # Database schema
│   ├── scripts/
│   │   ├── importData.js     # Data import script
│   │   ├── scheduler.js      # Scheduled tasks
│   │   └── callsheetScraper.js
│   ├── data/                 # CSV files for import
│   │   ├── systems.txt
│   │   ├── subsystems.txt
│   │   ├── pius.txt
│   │   ├── units_cards.txt
│   │   ├── components.txt
│   │   └── parameters.txt
│   ├── uploads/              # File upload directory
│   ├── middleware/           # Express middleware
│   ├── server.js             # Express app entry point
│   └── package.json
│
└── frontend/                 # React + Vite application
    ├── src/
    │   ├── components/       # React components
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── api.js           # Axios API client
    ├── public/              # Static assets
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MySQL** (v8.0 or higher)

### 1. Database Setup

#### Create Database and Import Schema

```bash
# Connect to MySQL
mysql -u root -p

# In MySQL shell:
CREATE DATABASE lab_diary;
USE lab_diary;
SOURCE backend/models/queries.sql;
EXIT;
```

#### Database Schema Overview

The application uses a hierarchical structure with the following main tables:

**System Hierarchy:**
- `systems` - Top-level systems (e.g., "L-Band System")
- `subsystems` - System subsystems (e.g., "L-Band RX")
- `pius` - Processing Interface Units
- `units_cards` - Individual units or cards
- `components` - Hardware components
- `component_parameters` - Parameters for each component

**Business Logic:**
- `callsheets` - Lab entry records
- `engineers` - Lab staff
- `lab_diary` - Detailed failure investigation logs
- `failure_classifications` - Failure type categories
- `reliability_categories` - Reliability assessment levels

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the template below and fill in your MySQL credentials
cat > .env << EOF
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=lab_diary
NODE_ENV=development
EOF

# Start the server
npm start

# OR use nodemon for development
npx nodemon server.js
```

#### Environment Variables (.env)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MySQL Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=lab_diary
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

## 📊 Data Import Process

The application includes scripts to import system hierarchy and configuration data from CSV files located in `backend/data/`.

### Data Files Format

Each data file contains comma-separated values in the following format:

#### `systems.txt`
```
System Name,System Code
L-Band System,LBS
S-Band System,SBS
```

#### `subsystems.txt`
```
system_id,Subsystem Name,Subsystem Code
1,L-Band RX,LRX
1,L-Band TX,LTX
```

#### `pius.txt`
```
system_id,subsystem_id,PIU Name,PIU Code
1,1,PIU-01,P01
1,1,PIU-02,P02
```

#### `units_cards.txt`
```
piu_id,Type (UNIT/CARD),Unit/Card Name,Code
1,UNIT,Unit A,UA
1,CARD,Card B,CB
```

#### `components.txt`
```
unit_card_id,Component Name,Component Code
1,Amplifier,AMP-001
1,Oscillator,OSC-001
```

#### `parameters.txt`
```
component_id,Parameter Name,Unit
1,Gain,dB
1,Frequency,MHz
```

### Running the Import Script

```bash
# From backend directory
cd backend

# Run the import script
node scripts/importData.js
```

The script will:
1. Read data files from `backend/data/`
2. Parse CSV format (comma-separated)
3. Insert records into appropriate database tables
4. Display status for each import phase

## 🔌 API Endpoints

### Callsheets
- `GET /api/callsheets` - Get all callsheets
- `POST /api/callsheets` - Create new callsheet
- `GET /api/callsheets/:id` - Get specific callsheet

### System Hierarchy
- `GET /api/hierarchy/systems` - Get all systems
- `GET /api/hierarchy/subsystems/:systemId` - Get subsystems for a system
- `GET /api/hierarchy/pius/:subsystemId` - Get PIUs for a subsystem
- `GET /api/hierarchy/units-cards/:piuId` - Get units/cards for a PIU
- `GET /api/hierarchy/components/:unitCardId` - Get components for a unit/card

### Lab Diary
- `GET /api/lab-diary` - Get all lab diary entries
- `POST /api/lab-diary` - Create new lab diary entry
- `GET /api/lab-diary/:id` - Get specific entry
- `PUT /api/lab-diary/:id` - Update entry
- `DELETE /api/lab-diary/:id` - Delete entry

### Engineers
- `GET /api/engineers` - Get all engineers
- `POST /api/engineers` - Add new engineer

### Failure Classifications
- `GET /api/failure-classifications` - Get all classifications
- `POST /api/failure-classifications` - Create classification

### Reliability Categories
- `GET /api/reliability-categories` - Get all categories
- `POST /api/reliability-categories` - Create category

## 🎯 Key Models and Queries

### Lab Diary Entry Model

A complete lab diary entry includes:

```javascript
{
  id: number,
  callsheet_id: number,
  engineer_id: number,
  
  // System Hierarchy
  system_id: number,
  subsystem_id: number,
  piu_id: number,
  unit_card_id: number,
  component_id: number,
  
  // Classification
  failure_classification_id: number,
  reliability_category_id: number,
  
  // Documentation
  failure_description: string,
  investigation: string,
  root_cause: string,
  solution: string,
  
  // Status and Tracking
  status: enum('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'),
  priority_level: number,
  created_at: timestamp,
  updated_at: timestamp
}
```

### Sample Queries

#### Get all failures for a component:
```sql
SELECT ld.*, c.name as component_name, fc.name as failure_class
FROM lab_diary ld
JOIN components c ON ld.component_id = c.id
JOIN failure_classifications fc ON ld.failure_classification_id = fc.id
WHERE ld.component_id = ?
ORDER BY ld.created_at DESC;
```

#### Get system hierarchy path for a component:
```sql
SELECT 
  s.name as system,
  ss.name as subsystem,
  p.name as piu,
  uc.name as unit_card,
  c.name as component
FROM components c
JOIN units_cards uc ON c.unit_card_id = uc.id
JOIN pius p ON uc.piu_id = p.id
LEFT JOIN subsystems ss ON p.subsystem_id = ss.id
LEFT JOIN systems s ON p.system_id = s.id
WHERE c.id = ?;
```

#### Get open failures for an engineer:
```sql
SELECT ld.*, c.name as component_name
FROM lab_diary ld
JOIN engineers e ON ld.engineer_id = e.id
JOIN components c ON ld.component_id = c.id
WHERE ld.engineer_id = ? AND ld.status != 'CLOSED'
ORDER BY ld.priority_level DESC;
```

## 🔄 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start  # or: npx nodemon server.js
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

### Production Build

```bash
# Build frontend
cd frontend
npm run build

# Serves optimized production build
npm run preview
```

## 📝 Common Tasks

### Adding New Data Files

1. Create a new CSV file in `backend/data/` with appropriate format
2. Add corresponding import function in `backend/scripts/importData.js`
3. Update the main import script to call your new function
4. Run: `node scripts/importData.js`

### Creating Custom Systems

The application supports custom systems/subsystems. Set `is_custom = true` when inserting:

```sql
INSERT INTO systems(name, code, is_custom) 
VALUES('Custom System', 'CS', true);
```

### File Upload Handling

Lab diary entries can include file attachments:
- Files are uploaded to `backend/uploads/lab-diary/`
- Served via static route: `/uploads/lab-diary/filename`
- Multer handles file validation and storage

## 🛠️ Troubleshooting

### Database Connection Issues
```
Error: connect ECONNREFUSED
```
- Ensure MySQL service is running
- Verify credentials in `.env` file
- Check database exists: `SHOW DATABASES;`

### Port Already in Use
```
Error: EADDRINUSE: address already in use :::5000
```
- Change PORT in `.env` or kill process on port 5000

### Import Script Fails
- Verify CSV files in `backend/data/` exist and have correct format
- Check file encoding is UTF-8
- Ensure database tables exist (`SOURCE backend/models/queries.sql`)

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/)
- [MySQL Documentation](https://dev.mysql.com/doc/)


