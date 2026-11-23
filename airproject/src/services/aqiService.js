import aqiData from "../data/aqi.json";

export const getCurrentAQI = async () => {
  // TODO: Replace mock data with backend API call
  // Endpoint: GET /api/aqi/current
  // return axios.get(`${API.BASE_URL}${API.AQI}/current`);
  return Promise.resolve(aqiData);
};

export const getAQIHistory = async (type = "daily") => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/aqi/history?type=${type}
  const { history } = aqiData;
  return Promise.resolve(history[type] || []);
};
