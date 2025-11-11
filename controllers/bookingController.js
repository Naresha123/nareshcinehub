/**
 * Booking Controller
 * Handles HTTP requests related to bookings
 */

const bookingModel = require('../models/bookingModel');

/**
 * Create a new booking
 * POST /bookings
 */
async function createBooking(req, res) {
  try {
    const { movie_id, user_name, tickets, total_price, seats } = req.body;
    
    // Input validation
    if (!movie_id || !user_name || !tickets || !total_price) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: movie_id, user_name, tickets, total_price'
      });
    }
    
    // Validate data types
    if (isNaN(movie_id) || isNaN(tickets) || isNaN(total_price)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid data types for movie_id, tickets, or total_price'
      });
    }
    
    if (tickets <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Number of tickets must be greater than 0'
      });
    }
    
    if (total_price <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Total price must be greater than 0'
      });
    }
    
    if (typeof user_name !== 'string' || user_name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'User name must be a non-empty string'
      });
    }
    
    // Create booking
    const booking = await bookingModel.createBooking({
      movie_id: parseInt(movie_id),
      user_name: user_name.trim(),
      tickets: parseInt(tickets),
      total_price: parseFloat(total_price),
      seats: seats || null
    });
    
    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    console.error('Error in createBooking controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: error.message
    });
  }
}

/**
 * Get all bookings
 * GET /bookings
 */
async function getAllBookings(req, res) {
  try {
    const bookings = await bookingModel.getAllBookings();
    res.status(200).json({
      success: true,
      data: bookings,
      count: bookings.length
    });
  } catch (error) {
    console.error('Error in getAllBookings controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: error.message
    });
  }
}

module.exports = {
  createBooking,
  getAllBookings
};

