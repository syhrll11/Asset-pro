import axios from "axios";
import { demoAdapter } from "./demoAdapter";

const apiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
};

if (import.meta.env.VITE_DEMO_MODE === "true") {
  apiConfig.adapter = demoAdapter;
}

const API = axios.create(apiConfig);

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
