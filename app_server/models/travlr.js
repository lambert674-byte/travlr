
const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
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

mongoose.model('trips', tripSchema);
