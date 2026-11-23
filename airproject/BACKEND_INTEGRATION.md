# Backend Integration Guide

This document explains the architecture of the AirIndx frontend and how backend developers should approach integrating real APIs.

## Project Architecture & Goal

The AirIndx frontend is designed to be **completely backend-ready**. 
Currently, it uses mock JSON data. When backend APIs are ready, you should be able to integrate them **without modifying any UI components, layouts, styling, charts, or animations.**

The architecture enforces a strict separation of concerns, following this data flow:

```
Backend API -> Service Layer -> Custom Hook -> Page -> Reusable Component
```
*(Currently: Mock JSON -> Service Layer -> Custom Hook -> Page -> Reusable Component)*

## Folder Structure

```
src/
├── assets/          # Static images, icons, etc.
├── components/      # Pure, reusable UI components (receive data via props)
├── config/          # Global configuration (e.g., api.js for endpoints)
├── context/         # React Contexts (e.g., AuthContext, ThemeContext)
├── data/            # Mock JSON files (to be removed/ignored after integration)
├── hooks/           # Custom React hooks for data fetching (e.g., useAQI, useWeather)
├── pages/           # Page layouts composing multiple components
├── services/        # API call definitions (Axios/Fetch logic goes here)
└── utils/           # Helper functions
```

## How to Integrate Backend APIs

When you are ready to connect the backend, follow these exact steps. **Do not modify files in `src/components/` or `src/pages/` unless absolutely necessary.**

### 1. Configure Environment Variables
Set the `VITE_API_BASE_URL` in the `.env` file (see `.env.example`).

### 2. Update API Endpoints
Open `src/config/api.js` and update the paths to match your backend routes.

```javascript
export const API = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  AQI: "/api/v1/aqi",
  // ... other endpoints
};
```

### 3. Implement the Service Layer
Open the relevant service file in `src/services/` (e.g., `aqiService.js`, `authService.js`).
- Remove the `import mockData from "../data/..."`.
- Remove the `Promise.resolve(mockData)` lines.
- Implement the actual HTTP request using `fetch` or `axios`.
- Look for `// TODO:` comments to see exactly what needs to be replaced.

**Example `src/services/aqiService.js` Integration:**

*Before (Current):*
```javascript
import aqiData from "../data/aqi.json";
import { API } from "../config/api";

export const getCurrentAQI = async () => {
  // TODO: Replace with backend API call
  // Endpoint: GET /api/aqi/current
  // return axios.get(`${API.BASE_URL}${API.AQI}/current`);
  return Promise.resolve(aqiData);
};
```

*After Integration:*
```javascript
import axios from "axios";
import { API } from "../config/api";

export const getCurrentAQI = async () => {
  const response = await axios.get(`${API.BASE_URL}${API.AQI}/current`);
  return response.data; // Ensure response matches the expected component shape
};
```

### 4. Authentication Integration
- Update `src/services/authService.js` with real login/register/logout API calls.
- Update `src/context/AuthContext.jsx` to store JWT tokens (e.g., in `localStorage` or secure cookies) and handle the initial session check on mount.

### 5. Hook Migration (Optional)
The custom hooks in `src/hooks/` (e.g., `useAQI.js`) currently use basic `useState` and `useEffect` for data fetching. 
If your team prefers, you can replace the internals of these hooks with **React Query** or **SWR**. Because the UI components consume the hooks directly, swapping to React Query will not break the UI.

## What NOT to modify
To maintain modularity and avoid breaking the UI design:
- Do NOT directly import backend APIs or JSON into `src/components/`.
- Do NOT alter the props structure expected by components like `AQITrendChart` or `WeatherCard`. Ensure your API transforms data in the `Service Layer` or `Hook Layer` to match what the UI expects.
- Do NOT hardcode endpoints inside services; always use `src/config/api.js`.
