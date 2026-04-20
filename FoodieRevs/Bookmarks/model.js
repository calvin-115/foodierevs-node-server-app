import mongoose from "mongoose";
import schema from "./schema.js";

const model = mongoose.model("BookmarkModel", schema);
export default model;