const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const router = express.Router();

const {
  createLabDiary,
  getAllLabDiaries,
  getLabDiaryDetails
} = require('../controllers/labDiary.controller');

const uploadDir = path.join(
  __dirname,
  '..',
  'uploads',
  'lab-diary'
);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  }
});

const allowedMimeTypes = new Set([
  'image/jpeg',
  'image/png',
  'application/pdf'
]);

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      return cb(
        new Error('Only JPG, PNG, and PDF files are allowed')
      );
    }
    return cb(null, true);
  }
});

router.get('/', getAllLabDiaries);
router.get('/:id', getLabDiaryDetails);
router.post(
  '/',
  upload.fields([
    { name: 'investigation_images', maxCount: 5 },
    { name: 'solution_images', maxCount: 5 }
  ]),
  createLabDiary
);

module.exports = router;