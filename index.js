import "dotenv/config";
import express from "express";
import session from "express-session";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./FoodieRevs/Users/routes.js";
import TMDBRoutes from "./FoodieRevs/TMDB/routes.js";
import ReviewRoutes from "./FoodieRevs/Reviews/routes.js";
import BookmarkRoutes from "./FoodieRevs/Bookmarks/routes.js";
import FollowRoutes from "./FoodieRevs/Follows/routes.js";

const app = express();

app.use(
    cors({
        credentials: true,
        origin: process.env.CLIENT_URL || "http://localhost:3000",
    })
);

const sessionOptions = {
    secret: process.env.SESSION_SECRET || "foodierevs secret",
    resave: false,
    saveUninitialized: false,
};

if (process.env.SERVER_ENV === "production") {
    sessionOptions.proxy = true;
    sessionOptions.cookie = {
        sameSite: "none",
        secure: true,
        domain: process.env.SERVER_URL,
    };
}

app.use(session(sessionOptions));
app.use(express.json());

UserRoutes(app);
TMDBRoutes(app);
ReviewRoutes(app);
BookmarkRoutes(app);
FollowRoutes(app);

const CONNECTION_STRING =
    process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/foodierevs";

mongoose.connect(CONNECTION_STRING).then(() => {
    console.log("Connected to MongoDB");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`FoodieRevs server running on port ${PORT}`);
});