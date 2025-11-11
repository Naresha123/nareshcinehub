/**
 * Booking Routes
 * Defines all routes related to bookings
 */

const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// POST /bookings - Create a new booking
router.post('/', bookingController.createBooking);

// GET /bookings - Get all bookings
router.get('/', bookingController.getAllBookings);

module.exports = router;

