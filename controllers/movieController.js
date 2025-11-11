/**
 * 🎬 NareshCineHub - Movie Controller (Dummy Data Version)
 * This version works perfectly on Render without MySQL.
 * It returns static movie data (Baahubali, Pushpa, KGF).
 */

// ✅ Dummy Movie Data
const movies = [
  {
    id: 1,
    title: "Baahubali: The Beginning",
    description:
      "In the kingdom of Mahishmati, while pursuing his love, Shivudu learns about the conflict-ridden past of his family and his legacy.",
    poster_url:
      "https://m.media-amazon.com/images/M/MV5BM2YxZThhZmEtYzM0Yi00OWYxLWI4NGYtM2Y2ZDNmOGE0ZWQzXkEyXkFqcGc@._V1_.jpg",
    price: 190,
    show_time: "2025-01-20 18:00:00",
  },
  {
    id: 2,
    title: "Pushpa: The Rise",
    description:
      "A laborer rises through the ranks of a red sandalwood smuggling syndicate, making enemies along the way.",
    poster_url:
      "https://m.media-amazon.com/images/M/MV5BNzliZGNhNDQtMjcxMC00YmMzLWE1NzktOGFjOGEzMzUyNDZlXkEyXkFqcGc@._V1_.jpg",
    price: 180,
    show_time: "2025-01-20 20:30:00",
  },
  {
    id: 3,
    title: "KGF: Chapter 2",
    description:
      "Rocky takes control of the Kolar Gold Fields and faces new enemies while fighting to protect his empire.",
    poster_url:
      "https://m.media-amazon.com/images/M/MV5BZmQzZjVkZTUtYjI4ZC00ZDJmLWI0ZDUtZTFmMGM1Mzc5ZjIyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    price: 200,
    show_time: "2025-01-20 22:00:00",
  },
];

/**
 * ✅ Get all movies
 * Endpoint: GET /api/movies
 */
async function getAllMovies(req, res) {
  try {
    res.status(200).json({
      success: true,
      data: movies,
      count: movies.length,
    });
  } catch (error) {
    console.error("Error in getAllMovies:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch movies",
      error: error.message,
    });
  }
}

/**
 * ✅ Get movie by ID
 * Endpoint: GET /api/movies/:id
 */
async function getMovieById(req, res) {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid movie ID",
      });
    }

    // Find movie
    const movie = movies.find((m) => m.id === parseInt(id));

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    // Return movie
    res.status(200).json({
      success: true,
      data: movie,
    });
  } catch (error) {
    console.error("Error in getMovieById:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch movie",
      error: error.message,
    });
  }
}

module.exports = {
  getAllMovies,
  getMovieById,
};
