import axios from "axios";

// ✅ Define your backend URL here
const API_URL = "http://localhost:8080";

const getTransactions = () => {
  return axios.get(`${API_URL}/getTransactions`);
};

const getTransactionsByUser = (userId) => {
  return axios.get(`${API_URL}/getTransactions/${userId}`);
};

const getTransactionsByMonth = (userId, month) => {
  return axios.get(`${API_URL}/getTransactions/${userId}/${month}`);
};

const getTransactionsByMonthYear = (userId, month, year) => {
  return axios.get(`${API_URL}/getTransactions/${userId}/${month}/${year}`);
};

const getByCategory = (category) => {
  return axios.get(`${API_URL}/getTransactions/category/${category}`);
};

const addTransaction = (data) => {
  return axios.post(`${API_URL}/addTransaction`, data);
};

export default {
  getTransactions,
  getTransactionsByUser,
  getTransactionsByMonth,
  getTransactionsByMonthYear,
  getByCategory,
  addTransaction
};