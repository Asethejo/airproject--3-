// src/services/userService.js
// Placeholder service for user data.
// All methods return mock JSON from src/data/user.json.
// TODO: Replace mock data with real backend API calls.

import userData from "../data/user.json";

export const getUserProfile = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/user/profile
  // return axios.get(`${API.BASE_URL}${API.USER}/profile`);
  return Promise.resolve(userData.user);
};

export const updateUserProfile = async (profileData) => {
  // TODO: Replace with backend API call
  // Endpoint: PUT /api/user/profile
  // return axios.put(`${API.BASE_URL}${API.USER}/profile`, profileData);
  return Promise.resolve({ ...userData.user, ...profileData });
};
