const express = require('express');
const router = express.Router();
const {
  getCallsheets
} = require('../controllers/callsheet.controller');

router.get('/', getCallsheets);

module.exports = router;