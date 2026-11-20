
const mongoose = require('mongoose');
require('./app_server/models/db');

const trips = require('./app_server/trips.json');
const Trip = mongoose.model('trips');

async function seedDatabase() {
  try {
    await mongoose.connection.asPromise();

    const count = await Trip.countDocuments();

    if (count > 0) {
      console.log(`Database already contains ${count} trips.`);
      return;
    }

    const result = await Trip.insertMany(trips);
    console.log(`Successfully inserted ${result.length} trips.`);
  } catch (error) {
    console.error('Database seeding failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();

