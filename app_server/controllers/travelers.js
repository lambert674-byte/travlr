
const tripsEndpoint = 'http://localhost:3000/api/trips';

// Retrieve trip information from the REST API
const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        // Verify that the API request was successful
        if (!response.ok) {
            throw new Error(`API returned status ${response.status}`);
        }

        // Convert the API response into JSON
        const trips = await response.json();

        // Render the travel page using API data
        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });

    } catch (error) {
        console.error('Error retrieving trip data:', error);

        res.status(500).json({
            message: 'Unable to load trip information'
        });
    }
};

module.exports = {
    travel
};
