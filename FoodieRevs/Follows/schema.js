import mongoose from "mongoose";

const followSchema = new mongoose.Schema(
    {
        follower: { type: mongoose.Schema.Types.ObjectId, ref: "UserModel", required: true },
        following: { type: mongoose.Schema.Types.ObjectId, ref: "UserModel", required: true },
    },
    { collection: "follows", timestamps: true }
);

export default followSchema;