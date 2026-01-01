import axios from "axios";

// ✅ Use relative URL in dev (Vite proxy), absolute in prod
// Keeps the previous DEV/PROD logic style
const baseURL = import.meta.env.DEV
  ? "/api/v1" // relative path for proxy in development
  : `${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_VERSION}`;

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Optional: request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // You can log request here if needed
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;
