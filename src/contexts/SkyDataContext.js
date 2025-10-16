import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from './LocationContext';
import { fetchCelestialData, fetchSatelliteData } from '../services/astronomyAPI';

const SkyDataContext = createContext();

export const useSkyData = () => {
  const context = useContext(SkyDataContext);
  if (!context) {
    throw new Error('useSkyData must be used within a SkyDataProvider');
  }
  return context;
};

export const SkyDataProvider = ({ children }) => {
  const { location } = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stars, setStars] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [satellites, setSatellites] = useState([]);
  const [constellations, setConstellations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedObject, setSelectedObject] = useState(null);
  const [overlays, setOverlays] = useState({
    constellations: true,
    ecliptic: false,
    deepSky: false,
    satellites: false,
    planetLabels: true,
    starLabels: false
  });

  // Update celestial data when location or time changes
  useEffect(() => {
    if (location) {
      updateCelestialData();
    }
  }, [location, currentTime]);

  const updateCelestialData = async () => {
    if (!location) return;
    
    setLoading(true);
    try {
      const data = await fetchCelestialData(location, currentTime);
      setStars(data.stars || []);
      setPlanets(data.planets || []);
      setConstellations(data.constellations || []);
      
      if (overlays.satellites) {
        const satelliteData = await fetchSatelliteData(location, currentTime);
        setSatellites(satelliteData || []);
      }
    } catch (error) {
      console.error('Failed to fetch celestial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleOverlay = (overlayName) => {
    setOverlays(prev => ({
      ...prev,
      [overlayName]: !prev[overlayName]
    }));
  };

  const setTimeOffset = (hours) => {
    const newTime = new Date();
    newTime.setHours(newTime.getHours() + hours);
    setCurrentTime(newTime);
  };

  const resetTime = () => {
    setCurrentTime(new Date());
  };

  const value = {
    currentTime,
    setCurrentTime,
    stars,
    planets,
    satellites,
    constellations,
    loading,
    selectedObject,
    setSelectedObject,
    overlays,
    toggleOverlay,
    setTimeOffset,
    resetTime,
    updateCelestialData
  };

  return (
    <SkyDataContext.Provider value={value}>
      {children}
    </SkyDataContext.Provider>
  );
};
