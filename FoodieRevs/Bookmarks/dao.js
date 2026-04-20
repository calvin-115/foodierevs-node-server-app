import model from "./model.js";

export const createBookmark = (bookmark) => model.create(bookmark);

export const removeBookmark = (userId, movieId) =>
    model.deleteOne({ userId, movieId });

export const findBookmarksByUser = (userId) =>
    model.find({ userId }).sort({ createdAt: -1 });

export const isBookmarked = (userId, movieId) =>
    model.findOne({ userId, movieId });