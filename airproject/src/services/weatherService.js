import weatherData from "../data/weather.json";

export const getCurrentWeather = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/weather/current
  return Promise.resolve(weatherData);
};
