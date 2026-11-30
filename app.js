
const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

// Import routes
const indexRouter = require('./app_server/routes/index');

// Configure Handlebars
app.set('views', path.join(__dirname, 'app_server/views'));
app.set('view engine', 'hbs');

// Register Handlebars partials
hbs.registerPartials(
    path.join(__dirname, 'app_server/views/partials')
);

// Configure middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Register application routes
app.use('/', indexRouter);

// Serve static website files
app.use(express.static(path.join(__dirname, 'public')));

// Handle missing routes
app.use((req, res) => {
    res.status(404).send('Page Not Found');
});

module.exports = app;
