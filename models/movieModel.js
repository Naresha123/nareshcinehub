/**
 * Movie Model
 * Handles all database operations related to movies
 */

const db = require('../config/db');

/**
 * Get all movies from database
 * @returns {Promise<Array>} Array of movie objects
 */
async function getAllMovies() {
  try {
    // Use DISTINCT to prevent duplicate movies, or group by title to get unique movies
    const sql = `
      SELECT DISTINCT id, title, description, poster_url, price, show_time, created_at 
      FROM movies 
      ORDER BY id ASC
    `;
    const movies = await db.query(sql);
    
    // Additional check: Remove duplicates by title (keep the first one)
    const uniqueMovies = [];
    const seenTitles = new Set();
    
    for (const movie of movies) {
      if (!seenTitles.has(movie.title)) {
        seenTitles.add(movie.title);
        uniqueMovies.push(movie);
      }
    }
    
    return uniqueMovies;
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
}

/**
 * Get a single movie by ID
 * @param {number} id - Movie ID
 * @returns {Promise<Object>} Movie object
 */
async function getMovieById(id) {
  try {
    const sql = 'SELECT * FROM movies WHERE id = ?';
    const movies = await db.query(sql, [id]);
    
    if (movies.length === 0) {
      throw new Error('Movie not found');
    }
    
    return movies[0];
  } catch (error) {
    console.error('Error fetching movie:', error);
    throw error;
  }
}

module.exports = {
  getAllMovies,
  getMovieById
};

