// src/api.js
const API_URL = import.meta.env.VITE_API_URL;

// Generic GET request
export const getRequest = async (endpoint) => {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error(`GET ${endpoint} failed`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

// Generic POST request
export const postRequest = async (endpoint, data) => {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`POST ${endpoint} failed`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};
