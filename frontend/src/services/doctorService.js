import API from "./api";

export const getAllPatients = () => API.get("/doctor/patients");

export const getPatientDetails = (id) =>
  API.get(`/doctor/patient/${id}`);