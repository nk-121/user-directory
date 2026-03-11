const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json(user);
});

router.get("/search", async (req, res) => {
    const profession = req.query.profession;
    const users = await User.find({ profession: profession });
    res.json(users);
});

router.get("/:id", async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
});

router.post("/:id/comment", async (req, res) => {
    const user = await User.findById(req.params.id);
    user.comments.push(req.body);
    await user.save();
    res.json(user);
});

module.exports = router;