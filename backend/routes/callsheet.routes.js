const express = require('express');
const router = express.Router();
const {
    getCallsheets,
    receiveCallsheet
} = require('../controllers/callsheet.controller');

router.get('/', getCallsheets);

router.post(
    '/:id/receive',
    receiveCallsheet
);

router.get('/', getCallsheets);

module.exports = router;