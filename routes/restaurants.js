// routes/restaurants.js
const express = require('express');
const { getRestaurants, addReview } = require('../controllers/restaurantController');
const router = express.Router();

// Route to get restaurants (with filters)
router.route('/').get(getRestaurants);

// Path to add a review to a specific restaurant by its ID
router.route('/:id/reviews').post(addReview);

module.exports = router;