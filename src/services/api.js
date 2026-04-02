import axios from 'axios';
import { medicines } from '../data/mockData';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mediflow_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- Mock implementations (swap for real API calls when backend is ready) ---

export const getMedicines = async () => {
  return Promise.resolve([...medicines]);
};

export const addMedicine = async (medicine) => {
  const newMedicine = { ...medicine, id: Date.now() };
  return Promise.resolve(newMedicine);
};

export const updateMedicine = async (id, data) => {
  return Promise.resolve({ id, ...data });
};

export const deleteMedicine = async (id) => {
  return Promise.resolve({ id });
};

export default api;
