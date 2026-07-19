const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },
  
  // ✅ PROFILE FIELDS
  gender: String,
  dob: String,
  age: Number,

  height: Number,
  weight: Number,
  bloodGroup: String,
  bmi: Number,

  smoking: String,
  alcohol: String,
  workType: String,
  exercise: String,

  familyHistory: String,
  conditions: String,
  stressLevel: String,
  sleepQuality: String,

  profileCompleted: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("User", userSchema);