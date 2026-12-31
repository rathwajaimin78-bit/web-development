import mongoose from "mongoose";

const musicappSchema = new mongoose.Schema({
    title: String,
    albumes: String,
    inalbumes: Boolean,
});

export const musicapp = mongoose.model("musicapp", musicappSchema);