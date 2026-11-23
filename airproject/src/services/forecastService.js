// src/services/forecastService.js
// Placeholder service for forecast data.
// All methods return mock JSON from src/data/forecast.json.
// TODO: Replace mock data with real backend API calls.

import forecastData from "../data/forecast.json";

export const getHourlyForecast = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/forecast/hourly
  // return axios.get(`${API.BASE_URL}${API.FORECAST}/hourly`);
  return Promise.resolve(forecastData.hourly);
};

export const getWeeklyForecast = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/forecast/weekly
  // return axios.get(`${API.BASE_URL}${API.FORECAST}/weekly`);
  return Promise.resolve(forecastData.weekly);
};
