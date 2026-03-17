import axios from "axios";

const API_URL = "http://localhost:8080";

const getUserById = (id) => {
  return axios.get(`${API_URL}/users/${id}`);
};

export default {
  getUserById,
};