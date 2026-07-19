const express = require("express");
const router = express.Router();
const User = require("../models/User");

// SAVE PROFILE
router.post("/save-profile", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const { userId, ...data } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        ...data,
        profileCompleted: true
      },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to save profile" });
  }
});

// GET PROFILE
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

module.exports = router;