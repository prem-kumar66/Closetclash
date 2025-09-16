const mongoose = require('mongoose');

// Opening time schema
const openingTimeSchema = new mongoose.Schema({
  days: { type: String, required: true },
  opening: String,
  closing: String,
  closed: { type: Boolean, required: true }
});

// Review schema
const reviewSchema = new mongoose.Schema({
  author: String,
  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 5
  },
  reviewText: String,
  createdOn: { type: Date, default: Date.now }
});

// Location schema
const locationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  facilities: [String],
  coords: {
    type: { type: String, default: 'Point' }, // GeoJSON type
    coordinates: { type: [Number], index: '2dsphere' } // [lng, lat]
  },
  openingTimes: [openingTimeSchema],
  reviews: [reviewSchema]
});

// Compile model
mongoose.model('Location', locationSchema);
