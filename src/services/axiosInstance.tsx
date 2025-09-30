import axios from "axios";

let API_BASE = "http://localhost:5109";

// Remove trailing slashes and whitespace
API_BASE = API_BASE.replace(/\/+$|\s+/g, "");

// Ensure it ends with /api
const baseURL = API_BASE.endsWith("/api") ? API_BASE : API_BASE + "/api";

const axiosInstance = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

// Attach token to requests
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("rms_token");
  if (token && config.headers) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("rms_token");
      localStorage.removeItem("rms_user");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;