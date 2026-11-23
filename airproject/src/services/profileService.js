// src/services/profileService.js
// Placeholder service for profile data.
// All methods return mock JSON from src/data/profile.json.
// TODO: Replace mock data with real backend API calls.

import profileData from "../data/profile.json";

export const getProfile = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/profile
  // return axios.get(`${API.BASE_URL}${API.PROFILE}`);
  return Promise.resolve(profileData.profile);
};

export const updatePreferences = async (preferences) => {
  // TODO: Replace with backend API call
  // Endpoint: PUT /api/profile/preferences
  // return axios.put(`${API.BASE_URL}${API.PROFILE}/preferences`, preferences);
  return Promise.resolve({ ...profileData.profile, preferences: { ...profileData.profile.preferences, ...preferences } });
};
