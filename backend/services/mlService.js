const axios = require("axios");

const ML_API_URL = "http://127.0.0.1:8000/predict";

const callMLService = async (data) => {
  try {
    const response = await axios.post(ML_API_URL, data, {
      headers: {
        "Content-Type": "application/json"
      }
    });

    return response.data;

  } catch (error) {
    console.error("ML ERROR:", error.response?.data || error.message);
    throw error;
  }
};

module.exports = { callMLService };