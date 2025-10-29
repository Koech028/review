//contactsAPIs
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: `${API}/api/contacts`,
  withCredentials: true, // ✅ ensure cookies/session are sent
  headers: {
    "Content-Type": "application/json",
  },
});

export const contactsAPI = {
  // Fetch all contact submissions (admin use)
  list: async () => {
    const res = await api.get("/");
    return res.data;
  },

  // Send a new contact message (used in your Contact.jsx)
  create: async (data: any) => {
    const res = await api.post("/", data);
    return res.data;
  },

  // Admin replies to a message
  reply: async (id: string, data: any) => {
    const res = await api.post(`/${id}/reply`, data);
    return res.data;
  },

  // Admin deletes a message
  delete: async (id: string) => {
    const res = await api.delete(`/${id}`);
    return res.data;
  },
};
