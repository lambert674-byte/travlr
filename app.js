const express = require('express');
const path = require('path');

const app = express();

// Initialize MongoDB and register Mongoose models
require('./app_server/models/db');

// Import routes
const indexRouter = require('./app_server/routes/index');
const apiRouter = require('./app_server/routes/api');

// Configure middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Configure Handlebars views
app.set('views', path.join(__dirname, 'app_server/views'));
app.set('view engine', 'hbs');

// Register routes
app.use('/', indexRouter);
app.use('/api', apiRouter);

// Serve static website files
app.use(express.static(path.join(__dirname, 'public')));

// Handle missing routes
app.use((req, res) => {
    res.status(404).json({ message: 'Not Found' });
});

module.exports = app;