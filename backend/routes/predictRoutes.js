const express = require("express");
const router = express.Router();

const { getPrediction } = require("../controllers/predictController");

router.post("/", getPrediction);

module.exports = router;