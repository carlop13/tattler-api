// models/Restaurant.js
const mongoose = require('mongoose');

// We define the structure of a review/comment
const ReviewSchema = new mongoose.Schema({
  user: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: false,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

// We define the main structure of the restaurant
const RestaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  borough: {
    type: String,
  },
  cuisine: {
    type: String,
  },
  reviews: [ReviewSchema], // An array of reviews
});

module.exports = mongoose.model('Restaurant', RestaurantSchema);