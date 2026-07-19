const mongoose = require("mongoose");

const trackerSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  date: String,
  steps: Number,
  sleep: Number,
  water: Number,
  bp: String,
  sugar: Number
});

module.exports = mongoose.model("Tracker", trackerSchema);