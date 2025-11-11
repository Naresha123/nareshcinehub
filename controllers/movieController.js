/**
 * Movie Controller
 * Handles HTTP requests related to movies
 */

const movieModel = require('../models/movieModel');

/**
 * Get all movies
 * GET /movies
 */
async function getAllMovies(req, res) {
  try {
    const movies = await movieModel.getAllMovies();
    res.status(200).json({
      success: true,
      data: movies,
      count: movies.length
    });
  } catch (error) {
    console.error('Error in getAllMovies controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch movies',
      error: error.message
    });
  }
}

/**
 * Get a single movie by ID
 * GET /movies/:id
 */
async function getMovieById(req, res) {
  try {
    const { id } = req.params;
    
    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID'
      });
    }
    
    const movie = await movieModel.getMovieById(parseInt(id));
    
    res.status(200).json({
      success: true,
      data: movie
    });
  } catch (error) {
    console.error('Error in getMovieById controller:', error);
    
    if (error.message === 'Movie not found') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch movie',
      error: error.message
    });
  }
}

module.exports = {
  getAllMovies,
  getMovieById
};

