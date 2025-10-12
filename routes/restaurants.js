// routes/restaurants.js
const express = require('express');
const {
  getRestaurants,
  addReview,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} = require('../controllers/restaurantController');
const router = express.Router();

// Route for getting restaurants (with filters) and creating new ones
router
  .route('/')
  .get(getRestaurants)
  .post(createRestaurant);

// Route for updating and deleting a specific restaurant
router
  .route('/:id')
  .put(updateRestaurant)
  .delete(deleteRestaurant);

// Route for adding a review to a specific restaurant
// Note: Renamed to 'grades' to match the model
router.route('/:id/grades').post(addReview);

module.exports = router;