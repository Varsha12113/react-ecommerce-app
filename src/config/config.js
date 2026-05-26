// Base API URL
export const API_BASE =
  process.env.REACT_APP_API_URL || "https://api.escuelajs.co/api/v1/products";

// Axios config
export const axiosConfig = {
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
};