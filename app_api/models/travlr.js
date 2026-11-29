
const mongoose = require('mongoose');

// Define the trip database schema
const tripSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    description2: {
        type: String,
        required: true
    }
});

// Register the Mongoose model
mongoose.model('trips', tripSchema);
