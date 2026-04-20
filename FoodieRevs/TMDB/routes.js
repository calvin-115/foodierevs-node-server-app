import fetch from "node-fetch";

const TMDB_BASE = "https://api.themoviedb.org/3";

export default function TMDBRoutes(app) {
    const searchMovies = async (req, res) => {
        const { query, page } = req.query;
        if (!query) {
            return res.status(400).json({ message: "Query is required" });
        }
        try {
            const response = await fetch(
                `${TMDB_BASE}/search/movie?api_key=${process.env.TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page || 1}`,
            );
            const data = await response.json();
            res.json(data);
        } catch (error) {
            res.status(500).json({ message: "Error searching TMDB", error: error.message });
        }
    };

    const getMovieDetails = async (req, res) => {
        const { movieId } = req.params;
        try {
            const response = await fetch(
                `${TMDB_BASE}/movie/${movieId}?api_key=${process.env.TMDB_API_KEY}&append_to_response=credits`,
            );
            const data = await response.json();
            res.json(data);
        } catch (error) {
            res.status(500).json({ message: "Error fetching details", error: error.message });
        }
    };

    const getTrending = async (req, res) => {
        try {
            const response = await fetch(
                `${TMDB_BASE}/trending/movie/week?api_key=${process.env.TMDB_API_KEY}`,
            );
            const data = await response.json();
            res.json(data);
        } catch (error) {
            res.status(500).json({ message: "Error fetching trending", error: error.message });
        }
    };

    const getPopular = async (req, res) => {
        try {
            const response = await fetch(
                `${TMDB_BASE}/movie/popular?api_key=${process.env.TMDB_API_KEY}`,
            );
            const data = await response.json();
            res.json(data);
        } catch (error) {
            res.status(500).json({ message: "Error fetching popular", error: error.message });
        }
    };

    const getFoodMovies = async (req, res) => {
        try {
            const queries = ["cooking", "restaurant", "chef", "food"];
            const randomQuery = queries[Math.floor(Math.random() * queries.length)];
            const response = await fetch(
                `${TMDB_BASE}/search/movie?api_key=${process.env.TMDB_API_KEY}&query=${randomQuery}&page=1`,
            );
            const data = await response.json();
            res.json(data);
        } catch (error) {
            res.status(500).json({ message: "Error fetching food movies", error: error.message });
        }
    };

    app.get("/api/tmdb/search", searchMovies);
    app.get("/api/tmdb/trending", getTrending);
    app.get("/api/tmdb/popular", getPopular);
    app.get("/api/tmdb/food", getFoodMovies);
    app.get("/api/tmdb/:movieId", getMovieDetails);
}