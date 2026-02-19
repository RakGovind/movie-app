import axios from 'axios';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const signup = async (username, email, password, phone) => {
  const response = await axios.post(`${API_URL}/api/auth/signup`, {
    username,
    email,
    password,
    phone
  });
  return response.data;
};

export const login = async (emailOrUsername, password) => {
  const response = await axios.post(`${API_URL}/api/auth/login`, {
    emailOrUsername,
    password
  });
  return response.data;
};

export const getProfile = async () => {
  const response = await axios.get(`${API_URL}/api/auth/profile`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};
