import * as dao from "./dao.js";

export default function ReviewRoutes(app) {
    const createReview = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Must be logged in to review" });
        }
        const review = {
            ...req.body,
            userId: currentUser._id,
            username: currentUser.username,
            userRole: currentUser.role,
        };
        const newReview = await dao.createReview(review);
        res.json(newReview);
    };

    const findReviewsByMovie = async (req, res) => {
        const reviews = await dao.findReviewsByMovie(req.params.movieId);
        res.json(reviews);
    };

    const findReviewsByUser = async (req, res) => {
        const reviews = await dao.findReviewsByUser(req.params.userId);
        res.json(reviews);
    };

    const findAllReviews = async (req, res) => {
        const reviews = await dao.findAllReviews();
        res.json(reviews);
    };

    const deleteReview = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Not logged in" });
        }
        const review = await dao.findReviewById(req.params.reviewId);
        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }
        if (
            review.userId.toString() !== currentUser._id.toString() &&
            currentUser.role !== "ADMIN"
        ) {
            return res.status(403).json({ message: "Not authorized" });
        }
        await dao.deleteReview(req.params.reviewId);
        res.sendStatus(200);
    };

    app.post("/api/reviews", createReview);
    app.get("/api/reviews", findAllReviews);
    app.get("/api/reviews/movie/:movieId", findReviewsByMovie);
    app.get("/api/reviews/user/:userId", findReviewsByUser);
    app.delete("/api/reviews/:reviewId", deleteReview);
}