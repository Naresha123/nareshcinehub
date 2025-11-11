/**
 * Booking Model
 * Handles all database operations related to bookings
 */

const db = require('../config/db');

/**
 * Create a new booking
 * @param {Object} bookingData - Booking information
 * @param {number} bookingData.movie_id - Movie ID
 * @param {string} bookingData.user_name - User name
 * @param {number} bookingData.tickets - Number of tickets
 * @param {number} bookingData.total_price - Total price
 * @returns {Promise<Object>} Created booking object
 */
async function createBooking(bookingData) {
  try {
    const { movie_id, user_name, tickets, total_price, seats } = bookingData;
    
    const sql = `
      INSERT INTO bookings (movie_id, user_name, tickets, total_price, seats)
      VALUES (?, ?, ?, ?, ?)
    `;
    
    const result = await db.query(sql, [movie_id, user_name, tickets, total_price, seats || null]);
    
    // Fetch the created booking
    const bookingSql = 'SELECT * FROM bookings WHERE id = ?';
    const booking = await db.query(bookingSql, [result.insertId]);
    
    return booking[0];
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
}

/**
 * Get all bookings
 * @returns {Promise<Array>} Array of booking objects
 */
async function getAllBookings() {
  try {
    const sql = `
      SELECT b.*, m.title as movie_title, m.show_time, m.poster_url
      FROM bookings b
      JOIN movies m ON b.movie_id = m.id
      ORDER BY b.booking_time DESC
    `;
    const bookings = await db.query(sql);
    return bookings;
  } catch (error) {
    console.error('Error fetching bookings:', error);
    throw error;
  }
}

/**
 * Get booking by ID
 * @param {number} id - Booking ID
 * @returns {Promise<Object>} Booking object
 */
async function getBookingById(id) {
  try {
    const sql = `
      SELECT b.*, m.title as movie_title, m.show_time, m.poster_url
      FROM bookings b
      JOIN movies m ON b.movie_id = m.id
      WHERE b.id = ?
    `;
    const bookings = await db.query(sql, [id]);
    
    if (bookings.length === 0) {
      throw new Error('Booking not found');
    }
    
    return bookings[0];
  } catch (error) {
    console.error('Error fetching booking:', error);
    throw error;
  }
}

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById
};

