// controllers/restaurantController.js
const Restaurant = require('../models/Restaurant');

/**
 * @desc    Get all restaurants, with filtering option
 * @route   GET /api/restaurants
 */
exports.getRestaurants = async (req, res) => {
  try {
    let query = {};

    // Filtered by 'cuisine' if provided in the URL (ej. /api/restaurants?cuisine=Italian)
    if (req.query.cuisine) {
      query.cuisine = req.query.cuisine;
    }
    // Filtered by 'borough'
    if (req.query.borough) {
      query.borough = req.query.borough;
    }

    const restaurants = await Restaurant.find(query);
    res.status(200).json({ success: true, count: restaurants.length, data: restaurants });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

/**
 * @desc    Add a review (comment/rating) to a restaurant
 * @route   POST /api/restaurants/:id/reviews
 */
exports.addReview = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }

    // The body of the POST must contain: { user, rating, comment }
    const newReview = {
      user: req.body.user,
      rating: req.body.rating,
      comment: req.body.comment,
    };

    restaurant.reviews.push(newReview);
    await restaurant.save();

    res.status(201).json({ success: true, data: restaurant });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};