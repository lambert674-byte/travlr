const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Allow only supported trip fields
const getTripData = (body) => {
    return {
        code: body.code,
        name: body.name,
        image: body.image,
        description: body.description,
        description2: body.description2
    };
};

// Handle database and validation errors
const handleError = (res, error) => {
    console.error(error);

    if (error.code === 11000) {
        return res.status(409).json({
            message: 'Trip code already exists'
        });
    }

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            message: error.message
        });
    }

    return res.status(500).json({
        message: 'Unable to complete trip request'
    });
};

// GET: Retrieve all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).lean();

        return res.status(200).json(trips);

    } catch (error) {
        return handleError(res, error);
    }
};

// GET: Retrieve a specific trip by its code
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        }).lean();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);

    } catch (error) {
        return handleError(res, error);
    }
};

// POST: Create a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Trip.create(
            getTripData(req.body)
        );

        return res.status(201).json(trip);

    } catch (error) {
        return handleError(res, error);
    }
};

// PUT: Update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        trip.set(getTripData(req.body));

        const updatedTrip = await trip.save();

        return res.status(200).json(updatedTrip);

    } catch (error) {
        return handleError(res, error);
    }
};

// DELETE: Remove an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(204).send();

    } catch (error) {
        return handleError(res, error);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};