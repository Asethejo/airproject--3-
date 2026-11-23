// src/services/authService.js
// Placeholder service for authentication.
// All methods return mock data or simple promises.
// TODO: Replace mock logic with real backend API calls (e.g., JWT handling).

import userData from "../data/user.json";

export const login = async (_email, _password) => {
  // TODO: Replace with backend API call
  // Endpoint: POST /api/auth/login
  // return axios.post(`${API.BASE_URL}${API.AUTH}/login`, { email, password });
  return Promise.resolve({ token: "mock-jwt-token", user: userData.user });
};

export const register = async (userDataInput) => {
  // TODO: Replace with backend API call
  // Endpoint: POST /api/auth/register
  // return axios.post(`${API.BASE_URL}${API.AUTH}/register`, userDataInput);
  return Promise.resolve({ token: "mock-jwt-token", user: { ...userData.user, ...userDataInput } });
};

export const logout = async () => {
  // TODO: Replace with backend API call if needed (e.g., token invalidation)
  // Endpoint: POST /api/auth/logout
  // return axios.post(`${API.BASE_URL}${API.AUTH}/logout`);
  return Promise.resolve({ success: true });
};

export const forgotPassword = async (_email) => {
  // TODO: Replace with backend API call
  // Endpoint: POST /api/auth/forgot-password
  // return axios.post(`${API.BASE_URL}${API.AUTH}/forgot-password`, { email });
  return Promise.resolve({ success: true, message: "Password reset link sent." });
};
