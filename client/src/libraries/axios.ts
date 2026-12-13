import axios from "axios";

console.log("VITE_BACKEND_URL", import.meta.env.VITE_BACKEND_URL);
const URL = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
  baseURL: URL,
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && token !== "undefined" && token !== "null") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
