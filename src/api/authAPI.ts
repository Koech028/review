// src/api/authAPI.ts
import axios from "axios";

// Make sure your .env file contains:
// VITE_API_URL=https://clients.savannadesignsagency.com
// (or your local URL: http://localhost:5000)

const API = import.meta.env.VITE_API_URL;

// Axios global settings (optional but helpful)
axios.defaults.withCredentials = true; // always send cookies
axios.defaults.headers.common["Content-Type"] = "application/json";

export const authAPI = {
  // ------------------ LOGIN ------------------
  login: async (email: string, password: string) => {
    const res = await axios.post(
      `${API}/api/auth/login`,
      { email, password },
      { withCredentials: true }
    );
    return res.data;
  },

  // ------------------ LOGOUT ------------------
  logout: async () => {
    const res = await axios.post(`${API}/api/auth/logout`, {}, { withCredentials: true });
    return res.data;
  },

  // ------------------ VERIFY LOGIN ------------------
  verify: async () => {
    const res = await axios.get(`${API}/api/auth/verify`, { withCredentials: true });
    return res.data;
  },
};
