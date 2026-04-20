import * as dao from "./dao.js";

export default function BookmarkRoutes(app) {
    const createBookmark = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Must be logged in" });
        }
        const existing = await dao.isBookmarked(currentUser._id, req.body.movieId);
        if (existing) {
            return res.status(400).json({ message: "Already bookmarked" });
        }
        const bookmark = {
            ...req.body,
            userId: currentUser._id,
        };
        const newBookmark = await dao.createBookmark(bookmark);
        res.json(newBookmark);
    };

    const removeBookmark = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Must be logged in" });
        }
        await dao.removeBookmark(currentUser._id, req.params.movieId);
        res.sendStatus(200);
    };

    const findBookmarksByUser = async (req, res) => {
        const bookmarks = await dao.findBookmarksByUser(req.params.userId);
        res.json(bookmarks);
    };

    const checkBookmark = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.json({ bookmarked: false });
        }
        const existing = await dao.isBookmarked(currentUser._id, req.params.movieId);
        res.json({ bookmarked: !!existing });
    };

    app.post("/api/bookmarks", createBookmark);
    app.delete("/api/bookmarks/:movieId", removeBookmark);
    app.get("/api/bookmarks/user/:userId", findBookmarksByUser);
    app.get("/api/bookmarks/check/:movieId", checkBookmark);
}