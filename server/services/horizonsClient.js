const axios = require('axios');

const HORIZONS_BASE_URL = 'https://ssd.jpl.nasa.gov/api/horizons.api';
const NASA_API_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';

// Planet NAIF IDs for JPL Horizons
const PLANET_IDS = {
  'Mercury': '199',
  'Venus': '299',
  'Mars': '499',
  'Jupiter': '599',
  'Saturn': '699',
  'Uranus': '799',
  'Neptune': '899'
};

// Parse Horizons CSV output
const parseHorizonsResponse = (result, bodyName) => {
  try {
    const lines = result.split('\n');
    const soeIndex = lines.findIndex(line => line.includes('$$SOE'));
    const eoeIndex = lines.findIndex(line => line.includes('$$EOE'));
    
    if (soeIndex === -1 || eoeIndex === -1) {
      throw new Error('Invalid Horizons response format');
    }

    const dataLine = lines[soeIndex + 1];
    if (!dataLine) {
      throw new Error('No data in Horizons response');
    }

    const fields = dataLine.split(',').map(f => f.trim());
    
    // Extract RA and DEC (ICRF coordinates, columns 3 and 4)
    const ra = parseFloat(fields[3]) / 15; // Convert degrees to hours
    const dec = parseFloat(fields[4]);
    
    // Extract apparent RA and DEC (columns 5 and 6)
    const raApp = parseFloat(fields[5]) / 15;
    const decApp = parseFloat(fields[6]);
    
    // Extract azimuth and elevation (columns 9 and 10)
    const azimuth = parseFloat(fields[9]);
    const altitude = parseFloat(fields[10]);
    
    // Extract magnitude (column 19)
    const magnitude = parseFloat(fields[19]);
    
    // Extract distance (column 42)
    const distance = parseFloat(fields[42]);

    return {
      name: bodyName,
      ra: ra,
      dec: dec,
      raApp: raApp,
      decApp: decApp,
      azimuth: azimuth,
      altitude: altitude,
      magnitude: magnitude,
      distance: distance,
      visible: altitude > 0
    };
  } catch (error) {
    console.error(`Error parsing Horizons response for ${bodyName}:`, error);
    throw error;
  }
};

// Format date for Horizons API
const formatHorizonsDate = (date) => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hour = String(date.getUTCHours()).padStart(2, '0');
  const minute = String(date.getUTCMinutes()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hour}:${minute}`;
};

// Query JPL Horizons for a single body
const queryHorizons = async (bodyId, latitude, longitude, altitude, timestamp) => {
  const startTime = formatHorizonsDate(timestamp);
  const endDate = new Date(timestamp.getTime() + 60000); // 1 minute later
  const stopTime = formatHorizonsDate(endDate);
  
  const params = {
    format: 'json',
    COMMAND: `'${bodyId}'`,
    CENTER: `'coord@399'`,
    SITE_COORD: `'${longitude},${latitude},${altitude / 1000}'`, // Convert m to km
    MAKE_EPHEM: "'YES'",
    TABLE_TYPE: "'OBSERVER'",
    START_TIME: `'${startTime}'`,
    STOP_TIME: `'${stopTime}'`,
    STEP_SIZE: "'30 m'",
    CSV_FORMAT: "'YES'",
    ANG_FORMAT: "'DEG'"
  };

  try {
    const response = await axios.get(HORIZONS_BASE_URL, { 
      params,
      timeout: 15000 
    });

    if (response.data.error) {
      throw new Error(`Horizons API error: ${response.data.error}`);
    }

    return response.data.result;
  } catch (error) {
    if (error.response) {
      throw new Error(`Horizons API error: ${error.response.status} - ${error.response.statusText}`);
    }
    throw error;
  }
};

// Get all planet positions
const getPlanets = async (latitude, longitude, altitude, timestamp) => {
  const planets = [];
  
  for (const [name, id] of Object.entries(PLANET_IDS)) {
    try {
      const result = await queryHorizons(id, latitude, longitude, altitude, timestamp);
      const planetData = parseHorizonsResponse(result, name);
      planets.push(planetData);
    } catch (error) {
      console.error(`Failed to fetch ${name}:`, error.message);
      // Continue with other planets even if one fails
    }
  }

  return planets;
};

// Simplified satellite tracking (ISS example)
// For production, integrate with N2YO API or similar
const getSatellites = async (latitude, longitude, altitude, timestamp) => {
  // Placeholder - would integrate with N2YO or similar service
  // For now, return empty array
  return [];
};

module.exports = {
  getPlanets,
  getSatellites,
  queryHorizons,
  parseHorizonsResponse
};
