const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/signup", async (req, res) => {
  try {
    console.log("Signup body:", req.body);

    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ msg: "Username required" });
    }

    const exists = await User.findOne({ username });
    if (exists) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const user = await User.create({ username });
    console.log("User saved:", user);

    res.json(user);
  } catch (err) {
    console.log("Signup error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    console.log("Login body:", req.body);

    const { username } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
