// Import the database connection and trip schema
const mongoose = require('./db');
const Trip = require('./travlr');

// Read seed data from the JSON file
const trips = require('../trips.json');

// Populate the MongoDB database
const seedDB = async () => {
    try {
        await mongoose.connectionReady;

        // Validate all trips before modifying the database
        for (const trip of trips) {
            await new Trip(trip).validate();
        }

        // Delete existing records
        const deleted = await Trip.deleteMany({});
        console.log(`Deleted ${deleted.deletedCount} existing trips.`);

        // Insert the updated trip records
        const inserted = await Trip.insertMany(trips);
        console.log(`Successfully inserted ${inserted.length} trips.`);

    } catch (error) {
        console.error('Database seeding failed:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seedDB();