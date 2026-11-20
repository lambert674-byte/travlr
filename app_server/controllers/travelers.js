
const trips = require('../trips.json');

const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways',
        trips: trips
    });
};

module.exports = {
    travel
};
