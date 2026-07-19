const express = require("express");
const cors = require("cors");   
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const trackerRoutes = require("./routes/trackerRoutes");
const predictRoutes = require("./routes/predictRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/lifepredict")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", authRoutes); 
app.use("/api/tracker", trackerRoutes);
app.use("/api/predict", predictRoutes);
app.use("/api/profile", profileRoutes); 

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = 5050;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));