// src/services/routeService.js
// Placeholder service for route data.
// All methods return mock JSON from src/data/route.json.
// TODO: Replace mock data with real backend API calls.

import routeData from "../data/route.json";

export const getSafeRoute = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/route/safe
  // return axios.get(`${API.BASE_URL}${API.ROUTE}/safe`);
  return Promise.resolve(routeData.safeRoute);
};

export const compareRoutes = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/route/compare
  // return axios.get(`${API.BASE_URL}${API.ROUTE}/compare`);
  return Promise.resolve(routeData.routes);
};
