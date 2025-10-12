// controllers/restaurantController.js

const Restaurant = require('../models/Restaurant');

/**
 * @desc    Get restaurants with advanced filtering, sorting, and pagination.
 * @route   GET /api/restaurants
 * @access  Public
 */
exports.getRestaurants = async (req, res) => {
  try {
    let reqQuery = { ...req.query };

    // Fields to exclude from filtering (they are for sorting/pagination)
    const removeFields = ['sort', 'page', 'limit'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string to add MongoDB operators ($gt, $lt, etc.)
    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);
    
    let query = Restaurant.find(JSON.parse(queryStr));

    // Sorting logic
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('name'); // Default sort
    }

    // Pagination logic
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const total = await Restaurant.countDocuments(JSON.parse(queryStr));

    query = query.skip(startIndex).limit(limit);

    const restaurants = await query;

    // Pagination result object
    const pagination = {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalRestaurants: total,
    };

    res.status(200).json({
      success: true,
      count: restaurants.length,
      pagination,
      data: restaurants,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

/**
 * @desc    Add a review (grade) to a specific restaurant.
 * @route   POST /api/restaurants/:id/reviews
 * @access  Public
 */
exports.addReview = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found with this id' });
    }

    // Body should contain { grade, score }
    const newReview = {
      date: new Date(),
      grade: req.body.grade,
      score: req.body.score,
    };

    restaurant.grades.push(newReview);
    await restaurant.save();

    res.status(201).json({ success: true, data: restaurant });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

/**
 * @desc    Create a new restaurant.
 * @route   POST /api/restaurants
 * @access  Public
 */
exports.createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json({ success: true, data: restaurant });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

/**
 * @desc    Update a specific restaurant by ID.
 * @route   PUT /api/restaurants/:id
 * @access  Public
 */
exports.updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }

    res.status(200).json({ success: true, data: restaurant });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

/**
 * @desc    Delete a specific restaurant by ID.
 * @route   DELETE /api/restaurants/:id
 * @access  Public
 */
exports.deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};