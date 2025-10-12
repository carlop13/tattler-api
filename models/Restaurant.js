// models/Restaurant.js

const mongoose = require('mongoose');

/**
 * @file Defines the Mongoose schemas for the Tattler application.
 * @description This includes schemas for Restaurants, Grades (reviews), and Addresses.
 */

/**
 * Mongoose Schema for a single Grade.
 * This is used as a sub-document within the Restaurant schema.
 */
const GradeSchema = new mongoose.Schema({
  date: { type: Date },
  grade: { type: String },
  score: { type: Number },
});

/**
 * Mongoose Schema for the Restaurant's address.
 * This is also a sub-document.
 */
const AddressSchema = new mongoose.Schema({
  building: { type: String },
  coord: { type: [Number] }, // [longitude, latitude]
  street: { type: String },
  zipcode: { type: String },
});

/**
 * Mongoose Schema for the main Restaurant document.
 * This is the primary model for the 'restaurants' collection.
 */
const RestaurantSchema = new mongoose.Schema({
  address: { type: AddressSchema },
  borough: { type: String },
  cuisine: { type: String },
  grades: { type: [GradeSchema] }, // An array of grades (reviews)
  name: {
    type: String,
    required: [true, 'Please add a restaurant name'],
  },
  restaurant_id: { type: String },
});

module.exports = mongoose.model('Restaurant', RestaurantSchema);