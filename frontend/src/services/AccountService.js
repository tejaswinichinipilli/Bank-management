// src/services/AccountService.js
import axios from "axios";

const BASE_URL = "http://localhost:8080/api/accounts"; // adjust if your backend uses another port/path

export const createAccount = (account) => axios.post(BASE_URL, account);
export const getAllAccounts = () => axios.get(BASE_URL);
export const getAccountById = (id) => axios.get(`${BASE_URL}/${id}`);
export const updateAccount = (id, account) => axios.put(`${BASE_URL}/${id}`, account);
export const deleteAccount = (id) => axios.delete(`${BASE_URL}/${id}`);

export const deposit = (id, amount) => {
  return axios.put(`${BASE_URL}/${id}/deposit`, amount, {
    headers: { "Content-Type": "application/json" },
  });
};

export const withdraw = (id, amount) => {
  return axios.put(`${BASE_URL}/${id}/withdraw`, amount, {
    headers: { "Content-Type": "application/json" },
  });
};

