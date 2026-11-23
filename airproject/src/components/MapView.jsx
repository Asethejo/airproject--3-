import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getAQILevel } from '../services/api';
import { Navigation } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppTheme } from '../theme';
import { useLocationTranslation } from '../hooks/useLocationTranslation';

export default function MapView({ cities, selectedCity, onSelectCity }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  const { actualMode } = useAppTheme();
  const tileLayerRef = useRef(null);
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const geoJsonLayerRef = useRef(null);
  const markersRef = useRef({});
  const [coords, setCoords] = useState({ lat: 20.5937, lng: 78.9629 });
  const [loadingGeoJson, setLoadingGeoJson] = useState(false);
  const [mapMode, setMapMode] = useState('geojson'); // 'geojson' or 'hybrid'

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // 1. Initialize Map
    // India coordinates: Lat: 22.9734, Lng: 78.6569, Zoom: 5
    const indiaCenter = [22.9734, 78.6569];
    const map = L.map(mapContainerRef.current, {
      center: indiaCenter,
      zoom: 5,
      minZoom: 4,
      maxZoom: 10,
      zoomControl: false, // Disabling default zoom control to use our custom styled one
      attributionControl: false
    });

    mapRef.current = map;

    // 2. Set bounds to restrict map to Indian subcontinent
    const southWest = L.latLng(6.0, 67.0);
    const northEast = L.latLng(37.5, 98.0);
    const bounds = L.latLngBounds(southWest, northEast);
    map.setMaxBounds(bounds);
    map.on('drag', () => {
      map.panInsideBounds(bounds, { animate: false });
    });

    // 3. Add Tile Layer - CartoDB Dark Matter (No labels to let GeoJSON and our markers stand out)
    const initialUrl = actualMode === 'light' ? 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png' : 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png';
    const baseTile = L.tileLayer(initialUrl, {
      maxZoom: 20,
      subdomains: 'abcd'
    }).addTo(map);
    tileLayerRef.current = baseTile;

    // 4. Add Mouse Coordinates Tracker
    map.on('mousemove', (e) => {
      setCoords({
        lat: e.latlng.lat.toFixed(6),
        lng: e.latlng.lng.toFixed(6)
      });
    });

    // 5. Fetch and load India GeoJSON with glowing outlines
    setLoadingGeoJson(true);
    fetch('https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@main/geojson/india.geojson')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load boundary');
        return response.json();
      })
      .then(data => {
        if (!mapRef.current) return;
        const geoLayer = L.geoJSON(data, {
          style: {
            color: actualMode === 'light' ? '#333333' : '#ffffff', // Stroke outline
            weight: 1.5,
            fillColor: actualMode === 'light' ? '#e2e8f0' : '#0c0d21', // Background matching dashboard
            fillOpacity: 0.35,
            opacity: 0.7
          },
          onEachFeature: (feature, layer) => {
            // Highlight boundary on hover
            layer.on({
              mouseover: (e) => {
                const l = e.target;
                l.setStyle({
                  color: actualMode === 'light' ? '#111827' : '#ffffff',
                  fillColor: actualMode === 'light' ? '#cbd5e1' : '#1a1c29',
                  fillOpacity: 0.45
                });
              },
              mouseout: (e) => {
                const l = e.target;
                l.setStyle({
                  color: actualMode === 'light' ? '#333333' : '#ffffff',
                  fillColor: actualMode === 'light' ? '#e2e8f0' : '#0c0d21',
                  fillOpacity: 0.35
                });
              }
            });
          }
        }).addTo(mapRef.current);
        geoJsonLayerRef.current = geoLayer;
        setLoadingGeoJson(false);
      })
      .catch(err => {
        console.error('Error fetching GeoJSON map bounds:', err);
        if (!mapRef.current) return;
        setLoadingGeoJson(false);
        
        // Dynamic fallback overlay in case network is down
        L.polygon([
          [35.6, 74.5], [35.5, 77.5], [34.5, 79.0], [31.5, 79.0], 
          [30.2, 81.0], [27.8, 88.2], [27.0, 92.0], [28.2, 96.0],
          [26.5, 97.0], [24.0, 94.5], [22.0, 92.5], [22.0, 89.0],
          [21.6, 87.0], [17.5, 83.2], [13.0, 80.2], [10.0, 79.8],
          [8.0, 77.5], [9.5, 76.2], [12.0, 75.0], [15.0, 73.8],
          [19.0, 72.8], [22.8, 68.2], [24.5, 68.2], [26.0, 70.5],
          [30.5, 74.0], [32.5, 75.8], [34.5, 74.0], [35.6, 74.5]
        ], {
          color: actualMode === 'light' ? '#333333' : '#ffffff',
          fillColor: actualMode === 'light' ? '#e2e8f0' : '#050714',
          fillOpacity: 0.3
        }).addTo(mapRef.current);
      });

    return () => {
      map.remove();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (tileLayerRef.current) {
      tileLayerRef.current.setUrl(`https://{s}.basemaps.cartocdn.com/${actualMode === 'light' ? 'light' : 'dark'}_nolabels/{z}/{x}/{y}{r}.png`);
    }
    if (geoJsonLayerRef.current) {
      geoJsonLayerRef.current.setStyle({
        color: actualMode === 'light' ? '#333333' : '#ffffff',
        fillColor: actualMode === 'light' ? '#e2e8f0' : '#0c0d21',
      });
    }
  }, [actualMode]);

  // 6. Draw / Update Markers dynamically when cities change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !cities.length) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => map.removeLayer(marker));
    markersRef.current = {};

    cities.forEach(city => {
      const aqiInfo = getAQILevel(city.aqi);

      // Create Custom HTML DivIcon (badge styling)
      const customIcon = L.divIcon({
        className: 'custom-map-marker-container',
        html: `
          <div class="map-aqi-pulse-marker ${aqiInfo.class}" style="background-color: ${aqiInfo.color}">
            <div class="aqi-pulse" style="border-color: ${aqiInfo.color}"></div>
            <span class="aqi-text">${city.aqi}</span>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      // Construct detailed Popup contents matching mock screenshot
      const popupContent = L.DomUtil.create('div', 'map-popup-custom');
      popupContent.innerHTML = `
        <div class="popup-header">
          <span class="icon"><svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></span>
          <span class="title">${t('map.cityAqi', '{{city}}, India Air Quality', { city: tLocation(city.name) })}</span>
          <a href="#details" class="details-link" id="pop-link-${city.id}">${t('buttons.details', 'Details')}</a>
        </div>
        <div class="popup-aqi-row">
          <div class="popup-aqi-value" style="background-color: ${aqiInfo.color}">${city.aqi}</div>
          <div class="popup-aqi-meta">
            <span class="label">${t('map.indAqi', 'IND AQI')}</span>
            <span class="status" style="color: ${aqiInfo.color}">${t(aqiInfo.label)}</span>
          </div>
        </div>
        <div class="popup-weather-grid">
          <div class="w-item">
            <span class="icon">🌡️</span>
            <span class="val">${city.weather.temp}°C</span>
          </div>
          <div class="w-item">
            <span class="icon">💧</span>
            <span class="val">${city.weather.humidity}%</span>
          </div>
          <div class="w-item">
            <span class="icon">💨</span>
            <span class="val">${city.weather.windSpeed} km/h</span>
          </div>
        </div>
      `;

      // Event listener for details link in popup
      L.DomEvent.on(popupContent.querySelector('.details-link'), 'click', (e) => {
        e.preventDefault();
        onSelectCity(city);
      });

      const marker = L.marker([city.lat, city.lng], { icon: customIcon })
        .bindPopup(popupContent, {
          closeButton: false,
          offset: [0, -10],
          className: 'glass-leaflet-popup'
        })
        .addTo(map);

      marker.on('click', () => {
        onSelectCity(city);
      });

      markersRef.current[city.id] = marker;
    });
  }, [cities, onSelectCity, t, tLocation]);

  // 7. Track Selected City & flyTo camera
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedCity) return;

    const marker = markersRef.current[selectedCity.id];
    if (marker) {
      // Zoom into city coordinates
      map.flyTo([selectedCity.lat, selectedCity.lng], 6.5, {
        animate: true,
        duration: 1.2
      });

      // Delay popup opening slightly to complete translation
      setTimeout(() => {
        if (mapRef.current && marker) {
          marker.openPopup();
        }
      }, 1300);
    }
  }, [selectedCity]);

  // programmatically trigger zoom in / out
  const handleZoomIn = () => {
    if (mapRef.current) mapRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapRef.current) mapRef.current.zoomOut();
  };

  // center camera on entire country bounds
  const handleResetView = () => {
    if (mapRef.current) {
      mapRef.current.flyTo([22.9734, 78.6569], 5, {
        animate: true,
        duration: 1.0
      });
    }
  };

  return (
    <div className="map-view-container glass-card">
      {/* Map Element */}
      <div className="leaflet-map-element" ref={mapContainerRef} />

      {/* Loading Overlay */}
      {loadingGeoJson && (
        <div className="map-loading-overlay">
          <div className="spinner"></div>
          <span>{t('map.loadingBorders', 'Loading borders...')}</span>
        </div>
      )}

      {/* Floating Controls Overlay (Top) */}
      <div className="map-top-bar">
        <div className="map-mode-toggle glass-card">
          <button 
            className={`toggle-btn ${mapMode === 'geojson' ? 'active' : ''}`}
            onClick={() => setMapMode('geojson')}
          >
            {t('map.iqAir', 'IQ AIR MAP')}
          </button>
          <button 
            className={`toggle-btn ${mapMode === 'hybrid' ? 'active' : ''}`}
            onClick={() => setMapMode('hybrid')}
          >
            {t('map.hybridView', 'HYBRID VIEW')}
          </button>
        </div>
      </div>

      {/* Center Target/Recenter control */}
      <button className="map-recenter-btn glass-card" onClick={handleResetView} title={t('map.recenterTitle', 'Recenter India Map')}>
        <Navigation size={16} />
        <span>{t('map.recenter', 'RECENTER')}</span>
      </button>

      {/* Floating Coordinates Tracker (Bottom Center) */}
      <div className="map-coords-tracker glass-card">
        <span className="coord-item"><span className="label">X:</span> {coords.lat}</span>
        <span className="coord-item"><span className="label">Y:</span> {coords.lng}</span>
      </div>

      {/* Zoom Controls Overlay (Bottom Right) */}
      <div className="map-zoom-controls">
        <span className="zoom-text">{t('map.zoom', 'Zoom')}</span>
        <button className="zoom-btn" onClick={handleZoomIn}>+</button>
        <button className="zoom-btn" onClick={handleZoomOut}>-</button>
      </div>
    </div>
  );
}
