// blogsAPI.ts 
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: `${API}/api/blogs`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const blogsAPI = {
  list: async () => {
    const res = await api.get("/");
    return res.data;
  },

  create: async (data: any) => {
    const res = await api.post("/", data);
    return res.data;
  },

  update: async (id: string, data: any) => {
    const res = await api.put(`/${id}`, data);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/${id}`);
    return res.data;
  },

  get: async (id: string) => {
    const res = await api.get(`/${id}`);
    return res.data;
  },
};
