import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, default: "" },
        bio: { type: String, default: "" },
        avatar: { type: String, default: "" },
        role: {
            type: String,
            enum: ["CRITIC", "FOODIE", "ADMIN"],
            default: "FOODIE",
        },
        favoriteCuisine: { type: String, default: "" },
        location: { type: String, default: "" },
    },
    { collection: "users" }
);

export default userSchema;