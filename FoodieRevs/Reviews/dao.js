import model from "./model.js";

export const createReview = (review) => model.create(review);

export const findReviewsByMovie = (movieId) =>
    model.find({ movieId }).sort({ createdAt: -1 });

export const findReviewsByUser = (userId) =>
    model.find({ userId }).sort({ createdAt: -1 });

export const findAllReviews = () =>
    model.find().sort({ createdAt: -1 }).limit(20);

export const deleteReview = (reviewId) =>
    model.deleteOne({ _id: reviewId });

export const findReviewById = (reviewId) =>
    model.findById(reviewId);