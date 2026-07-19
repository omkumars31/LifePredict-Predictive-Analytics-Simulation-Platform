import API from "./api";

export const getPrediction = (data) => API.post("/predict", data);

export const getUserHealthData = () => API.get("/user/data");

export const addDailyEntry = (data) => API.post("/tracker", data);