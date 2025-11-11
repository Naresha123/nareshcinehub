/**
 * Movie Routes
 * Defines all routes related to movies
 */

const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

// GET /movies - Get all movies
router.get('/', movieController.getAllMovies);

// GET /movies/:id - Get a single movie by ID
router.get('/:id', movieController.getMovieById);

module.exports = router;

