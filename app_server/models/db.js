const mongoose = require('mongoose');

const host = process.env.DB_HOST || '127.0.0.1';
const database = process.env.DB_NAME || 'travlr';
const dbURI = `mongodb://${host}/${database}`;

// Monitor database connection events
mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
    console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// Connect to MongoDB with error handling
const connect = async () => {
    try {
        await mongoose.connect(dbURI, {
            serverSelectionTimeoutMS: 5000
        });
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exitCode = 1;
        throw error;
    }
};

// Gracefully close the database connection
const gracefulShutdown = async (msg) => {
    try {
        await mongoose.connection.close();
        console.log(`Mongoose disconnected through ${msg}`);
    } catch (error) {
        console.error('Database shutdown error:', error);
        process.exitCode = 1;
    }
};

// Handle nodemon restart
process.once('SIGUSR2', async () => {
    await gracefulShutdown('nodemon restart');
    process.kill(process.pid, 'SIGUSR2');
});

// Handle application termination
process.once('SIGINT', async () => {
    await gracefulShutdown('app termination');
    process.exit(process.exitCode || 0);
});

// Handle application shutdown
process.once('SIGTERM', async () => {
    await gracefulShutdown('app shutdown');
    process.exit(process.exitCode || 0);
});

// Import the Mongoose schema
require('./travlr');

// Establish the initial database connection
const connectionReady = connect();

connectionReady.catch(() => {
    // Connection failure has already been logged.
});

module.exports = mongoose;
module.exports.connectionReady = connectionReady;