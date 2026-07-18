import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  config.headers["x-user-id"] = config.headers["x-user-id"] || "demo-user";
  return config;
});

export function loadAddresses() {
  return apiClient.get("/address").then((res) => res.data);
}

export function createAddress(address) {
  return apiClient.post("/address", address).then((res) => res.data);
}

export function updateAddress(id, address) {
  return apiClient.put(`/address/${id}`, address).then((res) => res.data);
}

export function deleteAddress(id) {
  return apiClient.delete(`/address/${id}`).then((res) => res.data);
}

export function setDefaultAddressApi(id) {
  return apiClient.put(`/address/default/${id}`).then((res) => res.data);
}

export function fetchNearestStore(payload) {
  return apiClient.post("/address/nearest-store", payload).then((res) => res.data);
}
