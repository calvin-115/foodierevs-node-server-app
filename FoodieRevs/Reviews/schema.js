import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "UserModel", required: true },
        username: { type: String, required: true },
        userRole: { type: String, required: true },
        movieId: { type: String, required: true },
        movieTitle: { type: String, required: true },
        moviePoster: { type: String, default: "" },
        text: { type: String, required: true },
        rating: { type: Number, required: true, min: 1, max: 10 },
    },
    { collection: "reviews", timestamps: true }
);

export default reviewSchema;