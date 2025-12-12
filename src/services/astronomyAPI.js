import axios from 'axios';
import * as Astronomy from 'astronomy-engine';
import { getPlanetPosition } from '../utils/astroUtils';

import { constellationData } from '../data/constellations';
import { starCatalog } from '../data/starCatalog';

// Backend API endpoints
const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
const NASA_API_KEY = process.env.REACT_APP_NASA_API_KEY || 'DEMO_KEY';
const NASA_BASE_URL = 'https://api.nasa.gov';

// Cache for star catalog
let cachedStarCatalog = null;

// Suppress axios console errors for expected backend connection failures
// (The app works fine in offline mode with local data fallbacks)
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't log expected connection/timeout errors - these are normal when backend isn't running
    const expectedErrors = ['ERR_NETWORK', 'ECONNREFUSED', 'ECONNABORTED', 'ETIMEDOUT'];
    if (expectedErrors.includes(error.code)) {
      // Silently handle - the app will use fallback data
      return Promise.reject(error);
    }
    // Log other unexpected errors
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Calculate celestial coordinates
const calculateCelestialPosition = (ra, dec, lst, lat) => {
  // Convert right ascension and declination to altitude and azimuth
  const raRad = (ra * 15) * Math.PI / 180; // Convert hours to degrees then to radians
  const decRad = dec * Math.PI / 180;
  const latRad = lat * Math.PI / 180;
  const lstRad = lst * Math.PI / 180;

  const hourAngle = lstRad - raRad;

  // Calculate altitude
  const sinAlt = Math.sin(decRad) * Math.sin(latRad) +
    Math.cos(decRad) * Math.cos(latRad) * Math.cos(hourAngle);
  const altitude = Math.asin(sinAlt) * 180 / Math.PI;

  // Calculate azimuth
  const cosAz = (Math.sin(decRad) - Math.sin(latRad) * sinAlt) /
    (Math.cos(latRad) * Math.cos(Math.asin(sinAlt)));
  let azimuth = Math.acos(cosAz) * 180 / Math.PI;

  if (Math.sin(hourAngle) > 0) {
    azimuth = 360 - azimuth;
  }

  return { altitude, azimuth };
};

// Calculate Local Sidereal Time
const calculateLST = (longitude, date) => {
  const J2000 = new Date('2000-01-01T12:00:00Z');
  const daysSinceJ2000 = (date - J2000) / (1000 * 60 * 60 * 24);

  // Greenwich Mean Sidereal Time
  const gmst = 18.697374558 + 24.06570982441908 * daysSinceJ2000;

  // Local Sidereal Time
  const lst = gmst + longitude / 15;

  return (lst % 24) * 15; // Convert to degrees
};


async function calculatePlanetPositions(lat, lng, date, lst) {
  const planetNames = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];

  return planetNames.map(name => {
    try {
      const pos = getPlanetPosition(name, date);
      if (!pos) return null;

      // Calculate Az/Alt for valid visibility check
      const observer = new Astronomy.Observer(lat, lng, 0);
      const horizon = Astronomy.Horizon(date, observer, pos.ra, pos.dec, 'normal');

      return {
        name,
        ra: pos.ra,
        dec: pos.dec,
        magnitude: getPlanetMagnitude(name, pos.dist),
        azimuth: horizon.azimuth,
        altitude: horizon.altitude,
        visible: horizon.altitude > 0,
        type: 'planet',
        color: getPlanetColor(name)
      };
    } catch (error) {
      console.warn(`Failed to calculate position for ${name}:`, error);
      return null;
    }
  }).filter(Boolean);
};

function getPlanetMagnitude(name, dist) {
  const mags = {
    'Mercury': -0.5, 'Venus': -4.4, 'Mars': -1.5,
    'Jupiter': -2.7, 'Saturn': 0.4, 'Uranus': 5.7, 'Neptune': 7.8
  };
  return mags[name] || 0;
}

function getPlanetColor(name) {
  const colors = {
    'Mercury': '#B7B8B9',
    'Venus': '#FFC649',
    'Mars': '#E27B58',
    'Jupiter': '#C88B3A',
    'Saturn': '#FAD5A5',
    'Uranus': '#4FD0E4',
    'Neptune': '#4166F5'
  };
  return colors[name] || '#FFFFFF';
}

export const fetchCelestialData = async (location, currentTime) => {
  try {
    const { latitude, longitude, altitude = 0 } = location;
    const lst = calculateLST(longitude, currentTime);

    // Fetch star catalog from backend if not cached
    if (!cachedStarCatalog) {
      try {
        const starResponse = await axios.get(`${BACKEND_BASE_URL}/api/stars`, {
          params: { magnitudeLimit: 6.5 },
          timeout: 2000, // Reduced timeout
          // Suppress browser console network errors
          validateStatus: () => true, // Treat all status codes as valid
          headers: {
            'Cache-Control': 'no-cache'
          }
        }).catch(() => null); // Silently catch network errors

        if (starResponse && starResponse.data && starResponse.data.stars) {
          cachedStarCatalog = starResponse.data.stars;
          console.info('✅ Star catalog loaded from backend');
        } else {
          // Use local catalog
          cachedStarCatalog = starCatalog;
          console.info('⭐ Using local star catalog (offline mode)');
        }
      } catch (error) {
        // Fallback to local catalog
        cachedStarCatalog = starCatalog;
        console.info('⭐ Using local star catalog (offline mode)');
      }
    }

    // Process star catalog with real coordinates
    const visibleStars = cachedStarCatalog
      .map(star => {
        const position = calculateCelestialPosition(star.ra, star.dec, lst, latitude);
        return {
          ...star,
          ...position,
          visible: position.altitude > 0
        };
      })
      .filter(star => star.visible && star.magnitude < 6.5)
      .slice(0, 2000);

    // Fetch real planet positions from backend
    let planets = [];
    try {
      const planetResponse = await axios.get(`${BACKEND_BASE_URL}/api/ephemeris/planets`, {
        params: {
          latitude,
          longitude,
          altitude,
          time: currentTime.toISOString()
        },
        timeout: 2000, // Reduced timeout
        // Suppress browser console network errors
        validateStatus: () => true,
        headers: {
          'Cache-Control': 'no-cache'
        }
      }).catch(() => null); // Silently catch network errors

      if (planetResponse && planetResponse.data && planetResponse.data.planets) {
        planets = planetResponse.data.planets;
        console.info('✅ Planet positions loaded from backend');
      } else {
        // Fallback to client-side calculation
        console.info('🪐 Calculating planet positions locally (offline mode)');
        planets = await calculatePlanetPositions(latitude, longitude, currentTime, lst);
      }
    } catch (error) {
      // Fallback to client-side calculation
      console.info('🪐 Calculating planet positions locally (offline mode)');
      planets = await calculatePlanetPositions(latitude, longitude, currentTime, lst);
    }

    // Get constellation data
    const constellations = constellationData.map(constellation => ({
      ...constellation,
      stars: constellation.stars.map(starId =>
        visibleStars.find(star => star.id === starId)
      ).filter(Boolean)
    }));

    return {
      stars: visibleStars,
      planets: planets,
      constellations: constellations
    };
  } catch (error) {
    console.error('Error fetching celestial data:', error);
    throw error;
  }
};







export const fetchSatelliteData = async (location, currentTime) => {
  try {
    const { latitude, longitude, altitude = 0 } = location;

    // Fetch real satellite positions from backend
    try {
      const satelliteResponse = await axios.get(`${BACKEND_BASE_URL}/api/ephemeris/satellites`, {
        params: {
          latitude,
          longitude,
          altitude,
          time: currentTime.toISOString()
        },
        timeout: 10000
      });
      return satelliteResponse.data.satellites || [];
    } catch (error) {
      console.error('Failed to fetch satellite data from backend:', error);
      // Return empty array if backend unavailable
      return [];
    }
  } catch (error) {
    console.error('Error fetching satellite data:', error);
    return [];
  }
};

export const searchCelestialObjects = (query, stars, planets, constellations) => {
  const results = [];
  const searchTerm = query.toLowerCase();

  // Search stars
  stars.forEach(star => {
    if (star.name && star.name.toLowerCase().includes(searchTerm)) {
      results.push({ ...star, type: 'star' });
    }
  });

  // Search planets
  planets.forEach(planet => {
    if (planet.name.toLowerCase().includes(searchTerm)) {
      results.push({ ...planet, type: 'planet' });
    }
  });

  // Search constellations
  constellations.forEach(constellation => {
    if (constellation.name.toLowerCase().includes(searchTerm)) {
      results.push({ ...constellation, type: 'constellation' });
    }
  });

  return results.slice(0, 20); // Limit results
};

export const getObjectDetails = async (object) => {
  // Fetch detailed information about the selected object
  try {
    let details = {
      name: object.name,
      type: object.type,
      coordinates: {
        ra: object.ra,
        dec: object.dec,
        altitude: object.altitude,
        azimuth: object.azimuth
      }
    };

    if (object.type === 'star') {
      details = {
        ...details,
        magnitude: object.magnitude,
        spectralClass: object.spectralClass || 'Unknown',
        distance: object.distance || 'Unknown',
        description: `${object.name} is a star with apparent magnitude ${object.magnitude}.`
      };
    } else if (object.type === 'planet') {
      details = {
        ...details,
        magnitude: object.magnitude,
        description: getPlanetDescription(object.name)
      };
    } else if (object.type === 'constellation') {
      details = {
        ...details,
        mythology: object.mythology || 'Ancient constellation with rich mythological history.',
        stars: object.stars?.length || 0,
        description: object.description || `The constellation ${object.name}.`
      };
    }

    return details;
  } catch (error) {
    console.error('Error fetching object details:', error);
    return null;
  }
};

const getPlanetDescription = (planetName) => {
  const descriptions = {
    'Mercury': 'The smallest planet in our solar system and closest to the Sun.',
    'Venus': 'The hottest planet in our solar system, often called Earth\'s twin.',
    'Mars': 'The Red Planet, known for its rusty color from iron oxide.',
    'Jupiter': 'The largest planet in our solar system, a gas giant with many moons.',
    'Saturn': 'Famous for its prominent ring system, the second-largest planet.'
  };

  return descriptions[planetName] || `${planetName} is a celestial body in our solar system.`;
};
