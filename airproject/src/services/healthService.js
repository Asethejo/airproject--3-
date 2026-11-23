// src/services/healthService.js
// Placeholder service for health‑related data.
// All methods return mock JSON from src/data/health.json.
// TODO: Replace mock data with real backend API calls.
// Endpoint examples:
//   GET /api/health/recommendation
//   GET /api/health/sensitive-groups
//   GET /api/health/outdoor-activities

import healthData from "../data/health.json";

export const getHealthRecommendation = async () => {
  // TODO: Replace with backend API call
  // return axios.get(`${API.BASE_URL}${API.HEALTH}/recommendation`);
  return Promise.resolve({ recommendation: healthData.recommendation });
};

export const getSensitiveGroups = async () => {
  // TODO: Replace with backend API call
  // return axios.get(`${API.BASE_URL}${API.HEALTH}/sensitive-groups`);
  return Promise.resolve(healthData.sensitiveGroups);
};

export const getOutdoorActivities = async () => {
  // TODO: Replace with backend API call
  // return axios.get(`${API.BASE_URL}${API.HEALTH}/outdoor-activities`);
  return Promise.resolve(healthData.activities);
};
