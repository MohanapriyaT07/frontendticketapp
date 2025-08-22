import axios from "axios";

// Create an axios instance with base configuration
const api = axios.create({
  baseURL: "http://localhost:8081/api", // ✅ your backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// You can also add interceptors if you want to attach tokens later
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

export default api;
