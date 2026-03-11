const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    text: String,
    rating: Number
});

const userSchema = new mongoose.Schema({
    name: String,
    profession: String,
    profile: String,
    comments: [commentSchema]
});

module.exports = mongoose.model("User", userSchema);