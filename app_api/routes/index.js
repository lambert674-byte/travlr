const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Retrieve all trips or create a new trip
router.route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

// Retrieve, update, or delete an individual trip
router.route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip)
    .delete(tripsController.tripsDeleteTrip);

module.exports = router;