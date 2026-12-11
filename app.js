
// Load environment variables
require('dotenv').config();

const express = require('express');
const path = require('path');
const passport = require('passport');

// Verify that the JWT secret is configured
if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured');
}

const app = express();

// Initialize MongoDB and register Mongoose models
require('./app_api/models/db');

// Configure Passport authentication
require('./app_api/config/passport');

// Import routes
const indexRouter = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

// Configure middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static website files
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Passport
app.use(passport.initialize());

// Configure Handlebars views
app.set('views', path.join(__dirname, 'app_server/views'));
app.set('view engine', 'hbs');

// Register routes
app.use('/api', apiRouter);
app.use('/', indexRouter);

// Handle missing routes
app.use((req, res) => {
    res.status(404).json({ message: 'Not Found' });
});

// Handle application errors
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: 'Unauthorized access'
        });
    }

    console.error('Application error:', err.name);

    return res.status(500).json({
        message: 'Internal server error'
    });
});

module.exports = app;
