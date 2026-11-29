
const mongoose = require('mongoose');

// Prevent automatic index creation until migration is complete
mongoose.set('autoIndex', false);

require('./app_api/models/db');

const trips = require('./app_server/trips.json');
const Trip = mongoose.model('trips');

async function seedDatabase() {
    try {
        await mongoose.connection.asPromise();

        // Update existing trips or insert missing trips
        for (const trip of trips) {
            await Trip.updateOne(
                { name: trip.name },
                { $set: trip },
                {
                    upsert: true,
                    runValidators: true
                }
            );

            console.log(`Successfully updated: ${trip.name}`);
        }

        // Create the unique trip code index
        await Trip.createIndexes();

        // Verify database records
        const results = await Trip.find({}).lean();

        console.table(
            results.map(trip => ({
                code: trip.code,
                name: trip.name
            }))
        );

        console.log('Database seeding completed successfully.');

    } catch (error) {
        console.error('Database seeding failed:', error);
        process.exitCode = 1;

    } finally {
        await mongoose.connection.close();
    }
}

seedDatabase();
