
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET: Retrieve all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).lean();

        return res.status(200).json(trips);

    } catch (error) {
        console.error('Error retrieving trips:', error);

        return res.status(500).json({
            message: 'Unable to retrieve trips'
        });
    }
};

// GET: Retrieve a specific trip by its code
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip.find({
            code: req.params.tripCode
        }).lean();

        // Return 404 if the trip does not exist
        if (trips.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips[0]);

    } catch (error) {
        console.error('Error retrieving trip:', error);

        return res.status(500).json({
            message: 'Unable to retrieve trip'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};
