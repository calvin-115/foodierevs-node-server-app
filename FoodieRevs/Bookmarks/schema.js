import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "UserModel", required: true },
        movieId: { type: String, required: true },
        movieTitle: { type: String, required: true },
        moviePoster: { type: String, default: "" },
    },
    { collection: "bookmarks", timestamps: true }
);

export default bookmarkSchema;