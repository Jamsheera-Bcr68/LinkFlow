import axios from "axios";
import { showToast } from "./toater";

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

let isHandlingUnauthorized = false;

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url ?? "";

    // Skip auth routes so failed login attempts don't trigger "Session expired"
    const isAuthRoute =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/logout");

    if (status === 401 && !isAuthRoute) {
      localStorage.removeItem("token");

      if (!isHandlingUnauthorized) {
        isHandlingUnauthorized = true;
        showToast("Session expired. Please log in again.", "error");
        window.location.replace("/login");
      }
    }

    return Promise.reject(error);
  },
);


export default api;
