
const express = require('express');
const router = express.Router();

const travelController = require('../controllers/travel');

// GET travel page
router.get('/travel', travelController.travel);

// Redirect the old static travel page
router.get('/travel.html', (req, res) => {
    res.redirect('/travel');
});

module.exports = router;
