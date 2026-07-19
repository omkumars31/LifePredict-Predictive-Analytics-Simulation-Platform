const express = require("express");
const router = express.Router();
const Tracker = require("../models/Tracker");

// ✅ ADD THIS
const auth = require("../middleware/auth");

// SAVE
router.post("/save", auth, async (req, res) => {
  try {
    const { date, ...data } = req.body;

    const userId = req.user._id; // ✅ token se user

    const existing = await Tracker.findOne({ userId, date });

    if (existing) {
      const updated = await Tracker.findOneAndUpdate(
        { userId, date },
        data,
        { new: true }
      );
      return res.json(updated);
    }

    const tracker = await Tracker.create({
      userId,
      date,
      ...data
    });

    res.json(tracker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET
router.get("/:date", auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const { date } = req.params;

    const data = await Tracker.findOne({ userId, date });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;