import axios from "axios";

const api = axios.create({
  baseURL: "https://api.restful-api.dev",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export const fetchObjects = async (query) => {
  const params = query ? { search: query } : undefined;
  const response = await api.get("/objects", { params });
  return response.data;
};

export const fetchObjectById = async (id) => {
  const response = await api.get(`/objects/${id}`);
  return response.data;
};

export const createObject = async (payload) => {
  const response = await api.post("/objects", payload);
  return response.data;
};

export const updateObject = async (id, payload) => {
  const response = await api.put(`/objects/${id}` , payload);
  return response.data;
};

export const deleteObject = async (id) => {
  const response = await api.delete(`/objects/${id}`);
  return response.data;
};

export default api;


