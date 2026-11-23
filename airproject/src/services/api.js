/**
 * AirIndx India - Data & API Services Layer
 * 
 * This file serves as the isolated service layer for managing AQI data.
 * Currently, it serves mock data mimicking real-time database queries and API calls.
 * 
 * PLACEHOLDERS FOR DATABASE & BACKEND INTEGRATION ARE DETAILED BELOW.
 */

// ============================================================================
// 1. DATABASE & BACKEND PLACEHOLDERS (For future integration)
// ============================================================================
/*
  --- BACKEND INTEGRATION GUIDE ---
  
  To connect this frontend to a real backend (e.g., Node.js/Express, Python/FastAPI, or Django) 
  and a database (e.g., MongoDB, PostgreSQL, or MySQL):

  1. Enable the BACKEND_URL constant below.
  2. Implement backend routes matching these functions:
     - GET  /api/aqi/cities       -> Returns list of cities and their summary data
     - GET  /api/aqi/cities/:id   -> Returns detailed stats and historical data for a specific city
     - GET  /api/aqi/risk         -> Returns dynamic risk assessment based on regional weather
     - POST /api/search/history   -> Log searches to user profile / DB for analytics
  3. Uncomment the API fetch methods in the "PRODUCTION INTEGRATION" section below.

  --- MONGODB SCHEMA EXAMPLE ---
  const CityAQISchema = new mongoose.Schema({
    cityId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    lat: Number,
    lng: Number,
    aqi: Number,
    pollutants: {
      pm25: Number,
      pm10: Number,
      co: Number,
      no2: Number,
      so2: Number,
      o3: Number
    },
    weather: {
      temp: Number,
      humidity: Number,
      windSpeed: Number
    },
    updatedAt: { type: Date, default: Date.now }
  });
*/

// Toggle this to true to enable backend fetch instead of mock data
const USE_REAL_BACKEND = false; 
const BACKEND_API_URL = 'http://localhost:5000/api'; // Replace with actual backend server URL

/**
 * Helper to fetch data from real backend api
 */
async function fetchFromBackend(endpoint, options = {}) {
  try {
    const response = await fetch(`${BACKEND_API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${localStorage.getItem('token')}` // Auth placeholder
      },
      ...options
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch from backend [${endpoint}]:`, error);
    throw error;
  }
}


// ============================================================================
// 2. MOCK DATABASE (Local Cache / Fallback Data)
// ============================================================================

const mockCities = [
  {
    id: 'delhi',
    name: 'Delhi',
    state: 'Delhi',
    lat: 28.6139,
    lng: 77.2090,
    aqi: 284,
    dominantPollutant: 'PM2.5',
    weather: { temp: 34, humidity: 62, windSpeed: 8.5 },
    pollutants: { pm25: 234, pm10: 312, co: 2.1, no2: 84, so2: 12, o3: 45 },
    riskPercent: 78,
    riskText: 'High risk of respiratory irritation. Avoid heavy outdoor activities.'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    lat: 19.0760,
    lng: 72.8777,
    aqi: 82,
    dominantPollutant: 'PM10',
    weather: { temp: 29, humidity: 85, windSpeed: 15.2 },
    pollutants: { pm25: 28, pm10: 82, co: 0.9, no2: 34, so2: 8, o3: 25 },
    riskPercent: 35,
    riskText: 'Moderate risk due to humidity and costal wind dispersion.'
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    lat: 12.9716,
    lng: 77.5946,
    aqi: 42,
    dominantPollutant: 'O3',
    weather: { temp: 25, humidity: 55, windSpeed: 12.1 },
    pollutants: { pm25: 11, pm10: 38, co: 0.4, no2: 18, so2: 4, o3: 42 },
    riskPercent: 12,
    riskText: 'Low risk. Air quality is considered satisfactory, and air pollution poses little or no risk.'
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    lat: 22.5726,
    lng: 88.3639,
    aqi: 148,
    dominantPollutant: 'PM2.5',
    weather: { temp: 31, humidity: 78, windSpeed: 9.3 },
    pollutants: { pm25: 58, pm10: 132, co: 1.5, no2: 52, so2: 10, o3: 31 },
    riskPercent: 55,
    riskText: 'Unhealthy for sensitive groups. Children and elderly should limit outdoor exertion.'
  },
  {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    lat: 13.0827,
    lng: 80.2707,
    aqi: 48,
    dominantPollutant: 'PM10',
    weather: { temp: 32, humidity: 70, windSpeed: 14.0 },
    pollutants: { pm25: 14, pm10: 48, co: 0.6, no2: 21, so2: 5, o3: 38 },
    riskPercent: 15,
    riskText: 'Minimal risk. Enjoy normal outdoor activities.'
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    lat: 17.3850,
    lng: 78.4867,
    aqi: 78,
    dominantPollutant: 'NO2',
    weather: { temp: 28, humidity: 60, windSpeed: 11.2 },
    pollutants: { pm25: 24, pm10: 74, co: 1.1, no2: 42, so2: 6, o3: 33 },
    riskPercent: 30,
    riskText: 'Moderate risk. Sensitive individuals should monitor symptoms.'
  },
  {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    lat: 18.5204,
    lng: 73.8567,
    aqi: 68,
    dominantPollutant: 'PM2.5',
    weather: { temp: 27, humidity: 68, windSpeed: 10.5 },
    pollutants: { pm25: 21, pm10: 64, co: 0.8, no2: 28, so2: 5, o3: 29 },
    riskPercent: 25,
    riskText: 'Acceptable air quality. Standard conditions apply.'
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    lat: 23.0225,
    lng: 72.5714,
    aqi: 155,
    dominantPollutant: 'PM2.5',
    weather: { temp: 36, humidity: 45, windSpeed: 7.8 },
    pollutants: { pm25: 64, pm10: 145, co: 1.8, no2: 58, so2: 14, o3: 40 },
    riskPercent: 60,
    riskText: 'Unhealthy. Active children and adults, and people with respiratory disease, should avoid prolonged outdoor exertion.'
  },
  {
    id: 'srinagar',
    name: 'Srinagar',
    state: 'Jammu and Kashmir',
    lat: 34.0837,
    lng: 74.7973,
    aqi: 34,
    dominantPollutant: 'O3',
    weather: { temp: 22, humidity: 50, windSpeed: 6.2 },
    pollutants: { pm25: 9, pm10: 28, co: 0.3, no2: 12, so2: 2, o3: 34 },
    riskPercent: 8,
    riskText: 'Excellent conditions. Fresh mountain breeze dispersing pollutants.'
  },
  {
    id: 'guwahati',
    name: 'Guwahati',
    state: 'Assam',
    lat: 26.1445,
    lng: 91.7362,
    aqi: 174,
    dominantPollutant: 'PM2.5',
    weather: { temp: 30, humidity: 80, windSpeed: 5.4 },
    pollutants: { pm25: 100, pm10: 174, co: 2.3, no2: 68, so2: 16, o3: 28 },
    riskPercent: 68,
    riskText: 'Unhealthy. Wear masks when outdoors. High particulate matter trapped due to valley geography.'
  },
  {
    id: 'bhopal',
    name: 'Bhopal',
    state: 'Madhya Pradesh',
    lat: 23.2599,
    lng: 77.4126,
    aqi: 112,
    dominantPollutant: 'CO',
    weather: { temp: 31, humidity: 52, windSpeed: 8.9 },
    pollutants: { pm25: 39, pm10: 108, co: 1.4, no2: 38, so2: 9, o3: 36 },
    riskPercent: 45,
    riskText: 'Unhealthy for sensitive groups. Limit prolonged outdoor exposure.'
  }
];

// Historical trends for the chart (AQI over the past 7 days)
const mockHistoricalData = {
  delhi: [220, 240, 290, 275, 310, 295, 284],
  mumbai: [70, 75, 80, 85, 90, 88, 82],
  bengaluru: [35, 38, 45, 40, 42, 39, 42],
  kolkata: [110, 125, 135, 140, 155, 150, 148],
  chennai: [40, 42, 45, 48, 52, 50, 48],
  hyderabad: [65, 70, 78, 82, 80, 75, 78],
  pune: [55, 60, 62, 65, 72, 70, 68],
  ahmedabad: [130, 140, 145, 150, 160, 158, 155],
  srinagar: [28, 30, 32, 35, 38, 32, 34],
  guwahati: [140, 150, 162, 168, 180, 178, 174],
  bhopal: [95, 100, 105, 110, 115, 118, 112]
};


// ============================================================================
// 3. API SERVICE INTERFACE
// ============================================================================

/**
 * Fetches summary list of all cities for plotting markers
 * @returns {Promise<Array>} List of cities
 */
export async function getAQICities() {
  if (USE_REAL_BACKEND) {
    return await fetchFromBackend('/aqi/cities');
  }
  
  // Simulate network latency (250ms)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCities);
    }, 250);
  });
}

/**
 * Fetches full details for a single selected city
 * @param {string} cityId The ID of the city
 * @returns {Promise<Object>} Detailed AQI & weather statistics
 */
export async function getCityDetailedData(cityId) {
  if (USE_REAL_BACKEND) {
    return await fetchFromBackend(`/aqi/cities/${cityId}`);
  }

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const city = mockCities.find(c => c.id === cityId);
      if (city) {
        resolve({
          ...city,
          historical: mockHistoricalData[cityId] || [50, 50, 50, 50, 50, 50, 50]
        });
      } else {
        reject(new Error(`City with ID "${cityId}" not found.`));
      }
    }, 150);
  });
}

/**
 * Submits search history for logging in DB
 * @param {string} query Search terms
 */
export async function logSearchQuery(query) {
  console.log(`[API Service] Logging search to database placeholder: "${query}"`);
  
  if (USE_REAL_BACKEND) {
    return await fetchFromBackend('/search/history', {
      method: 'POST',
      body: JSON.stringify({ query, timestamp: new Date() })
    });
  }
  
  return Promise.resolve({ success: true });
}

/**
 * Helper to compute color and status based on AQI value
 * @param {number} aqi 
 */
export function getAQILevel(aqi) {
  if (aqi <= 50) return { label: 'aqi.good', color: '#10b981', class: 'aqi-good', desc: 'aqiDesc.good' };
  if (aqi <= 100) return { label: 'aqi.moderate', color: '#eab308', class: 'aqi-moderate', desc: 'aqiDesc.moderate' };
  if (aqi <= 150) return { label: 'aqi.sensitive', color: '#f97316', class: 'aqi-sensitive', desc: 'aqiDesc.sensitive' };
  if (aqi <= 200) return { label: 'aqi.unhealthy', color: '#ef4444', class: 'aqi-unhealthy', desc: 'aqiDesc.unhealthy' };
  if (aqi <= 300) return { label: 'aqi.veryUnhealthy', color: '#a855f7', class: 'aqi-very-unhealthy', desc: 'aqiDesc.veryUnhealthy' };
  return { label: 'aqi.hazardous', color: '#7f1d1d', class: 'aqi-hazardous', desc: 'aqiDesc.hazardous' };
}

/**
 * MOCK AUTHENTICATION & LOGIN SERVICE
 * 
 * PLACEHOLDER FOR BACKEND:
 * To integrate with a real database (e.g. MongoDB or PostgreSQL), your backend routes should:
 * 1. Receive POST /api/auth/login.
 * 2. Query user in Database: e.g. User.findOne({ email }).
 * 3. Verify password hash using bcrypt: await bcrypt.compare(password, user.passwordHash).
 * 4. Generate & return JWT Token: jwt.sign({ userId: user._id }, SECRET).
 */
export async function loginUser(email, password) {
  console.log(`[API Service] Verifying login credentials placeholder for: ${email}`);
  
  if (USE_REAL_BACKEND) {
    return await fetchFromBackend('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email.trim() && password.length >= 4) {
        resolve({
          success: true,
          user: {
            email: email,
            name: email.split('@')[0],
            role: 'Member'
          },
          token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' // Mock JWT
        });
      } else {
        reject(new Error('Invalid credentials. Password must be at least 4 characters.'));
      }
    }, 400);
  });
}


// ============================================================================
// 4. FORECASTING SERVICE (Predictive AQI - 1 to 24 hour ahead)
// ============================================================================

/**
 * Deterministic pseudo-random generator seeded by a string, so forecasts
 * stay stable across re-renders for the same city instead of jumping
 * around on every call.
 */
function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return function () {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a simulated 1-24hr AQI forecast for a city.
 *
 * BACKEND INTEGRATION NOTE:
 * In production, replace this with a call to the FastAPI prediction
 * service, e.g. GET /api/forecast/:cityId which would return output from
 * the trained LSTM/GRU time-series model (predicted AQI, pollutant
 * breakdown, health impact classification, and confidence interval).
 *
 * @param {Object} city
 * @returns {Promise<Array<{hour:number, predictedAqi:number, low:number, high:number}>>}
 */
export async function getAQIForecast(city) {
  if (!city) return Promise.resolve([]);

  if (USE_REAL_BACKEND) {
    return await fetchFromBackend(`/aqi/forecast/${city.id}`);
  }

  const rand = seededRandom(city.id + '-forecast');
  const baseline = city.aqi;

  return new Promise((resolve) => {
    setTimeout(() => {
      const points = [];
      for (let hour = 1; hour <= 24; hour++) {
        // Diurnal pattern: pollution tends to rise in early morning / evening
        // traffic windows, and dip mid-afternoon.
        const diurnal = Math.sin((hour / 24) * Math.PI * 2 - Math.PI / 2) * (baseline * 0.12);
        const drift = (rand() - 0.5) * (baseline * 0.08);
        const predicted = Math.max(5, Math.round(baseline + diurnal + drift));
        // Confidence interval widens the further out the prediction is
        const spread = Math.round(baseline * 0.05 + hour * 0.6);
        points.push({
          hour,
          predictedAqi: predicted,
          low: Math.max(0, predicted - spread),
          high: predicted + spread
        });
      }
      resolve(points);
    }, 300);
  });
}

// ============================================================================
// 5. ROUTE ADVISORY SERVICE (Travel exposure & alternative routes)
// ============================================================================

function haversineDistanceKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Builds a simulated cumulative AQI exposure profile for a trip between
 * two cities, plus one alternative (lower-exposure) route suggestion.
 *
 * BACKEND INTEGRATION NOTE:
 * In production this calls the Google Directions API for real polyline
 * waypoints, then queries predicted AQI along the path (see
 * "travel route pollution estimator" in the project spec) via
 * GET /api/route/exposure.
 *
 * @param {Object} source city object
 * @param {Object} destination city object
 * @param {string} departTime "HH:MM" 24h string
 */
export async function getRouteExposure(source, destination, departTime = '09:00') {
  if (USE_REAL_BACKEND) {
    return await fetchFromBackend('/route/exposure', {
      method: 'POST',
      body: JSON.stringify({ source: source.id, destination: destination.id, departTime })
    });
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      const distanceKm = haversineDistanceKm(source, destination);
      const avgSpeedKmh = 55;
      const durationHrs = Math.max(0.5, distanceKm / avgSpeedKmh);

      // Build waypoints by linear interpolation, sampling AQI along the path
      const steps = 6;
      const rand = seededRandom(`${source.id}-${destination.id}-${departTime}`);
      const waypoints = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const lat = source.lat + (destination.lat - source.lat) * t;
        const lng = source.lng + (destination.lng - source.lng) * t;
        const baseAqi = source.aqi + (destination.aqi - source.aqi) * t;
        const noise = (rand() - 0.5) * 25;
        waypoints.push({
          lat,
          lng,
          aqi: Math.max(5, Math.round(baseAqi + noise))
        });
      }

      const avgAqi = Math.round(
        waypoints.reduce((sum, w) => sum + w.aqi, 0) / waypoints.length
      );
      const peakAqi = Math.max(...waypoints.map((w) => w.aqi));

      const primaryRoute = {
        label: 'Fastest Route',
        distanceKm: Math.round(distanceKm),
        durationHrs: Math.round(durationHrs * 10) / 10,
        waypoints,
        avgAqi,
        peakAqi,
        level: getAQILevel(avgAqi)
      };

      // Alternative route: simulate a detour that trades ~15% more distance
      // for meaningfully lower pollution exposure (as if it skirted a
      // known high-pollution corridor).
      const altWaypoints = waypoints.map((w) => ({
        ...w,
        aqi: Math.max(5, Math.round(w.aqi * 0.72 + (rand() - 0.5) * 10))
      }));
      const altAvgAqi = Math.round(
        altWaypoints.reduce((sum, w) => sum + w.aqi, 0) / altWaypoints.length
      );

      const alternativeRoute = {
        label: 'Low-Pollution Route',
        distanceKm: Math.round(distanceKm * 1.15),
        durationHrs: Math.round(durationHrs * 1.15 * 10) / 10,
        waypoints: altWaypoints,
        avgAqi: altAvgAqi,
        peakAqi: Math.max(...altWaypoints.map((w) => w.aqi)),
        level: getAQILevel(altAvgAqi)
      };

      resolve({ primaryRoute, alternativeRoute, departTime });
    }, 350);
  });
}

// ============================================================================
// 6. HEALTH PROFILE, NOTIFICATION PREFS & EXPOSURE HISTORY (local persistence)
// ============================================================================
// These use localStorage as a lightweight client-side store standing in for
// user-profile & analytics tables in the real database (see MongoDB schema
// note at the top of this file). Swap for real fetch() calls to
// /api/profile, /api/notifications/prefs, and /api/exposure once the
// backend is live.

const STORAGE_KEYS = {
  PROFILE: 'airindx_health_profile',
  NOTIF_PREFS: 'airindx_notification_prefs',
  EXPOSURE: 'airindx_exposure_history',
  USERS: 'airindx_registered_users'
};

export function getHealthProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return raw
      ? JSON.parse(raw)
      : { conditions: [], ageGroup: 'adult', alertThreshold: 150 };
  } catch {
    return { conditions: [], ageGroup: 'adult', alertThreshold: 150 };
  }
}

export function saveHealthProfile(profile) {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  return profile;
}

export function getNotificationPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIF_PREFS);
    return raw
      ? JSON.parse(raw)
      : { pushEnabled: false, emailEnabled: false, thresholdBreachOnly: true };
  } catch {
    return { pushEnabled: false, emailEnabled: false, thresholdBreachOnly: true };
  }
}

export function saveNotificationPrefs(prefs) {
  localStorage.setItem(STORAGE_KEYS.NOTIF_PREFS, JSON.stringify(prefs));
  return prefs;
}

export function logExposure(city) {
  if (!city) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EXPOSURE);
    const history = raw ? JSON.parse(raw) : [];
    history.unshift({
      timestamp: new Date().toISOString(),
      cityId: city.id,
      cityName: city.name,
      aqi: city.aqi
    });
    localStorage.setItem(STORAGE_KEYS.EXPOSURE, JSON.stringify(history.slice(0, 50)));
  } catch {
    /* ignore storage errors (e.g. private browsing) */
  }
}

export function getExposureHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EXPOSURE);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearExposureHistory() {
  localStorage.removeItem(STORAGE_KEYS.EXPOSURE);
}

/**
 * MOCK SIGNUP / REGISTRATION SERVICE
 * PLACEHOLDER FOR BACKEND: POST /api/auth/register -> hash password (bcrypt),
 * create User document, return JWT.
 */
export async function registerUser(name, email, password) {
  if (USE_REAL_BACKEND) {
    return await fetchFromBackend('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
  }

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!name.trim() || !email.trim() || password.length < 4) {
        reject(new Error('Please provide a name, email, and a password of at least 4 characters.'));
        return;
      }
      resolve({
        success: true,
        user: { email, name, role: 'Member' },
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'
      });
    }, 450);
  });
}

/**
 * Finds the nearest known monitoring city to an arbitrary lat/lng, used to
 * approximate AQI for the user's live GPS position via spatial nearest-
 * neighbor lookup (production would use Kriging/IDW interpolation between
 * stations, per the project spec).
 */
export function findNearestCity(cities, lat, lng) {
  if (!cities.length) return null;
  let nearest = cities[0];
  let minDist = Infinity;
  for (const city of cities) {
    const dist = haversineDistanceKm({ lat, lng }, city);
    if (dist < minDist) {
      minDist = dist;
      nearest = city;
    }
  }
  return { city: nearest, distanceKm: Math.round(minDist) };
}
