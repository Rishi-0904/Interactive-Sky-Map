const express = require('express');
const router = express.Router();
const horizonsClient = require('../services/horizonsClient');
const { getCachedData, setCachedData } = require('../middleware/cache');

// Get planet positions
router.get('/planets', async (req, res) => {
  try {
    const { latitude, longitude, altitude = 0, time } = req.query;
    
    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const cacheKey = `planets_${latitude}_${longitude}_${time || 'now'}`;
    const cached = getCachedData(cacheKey);
    
    if (cached) {
      return res.json({ ...cached, cached: true });
    }

    const timestamp = time ? new Date(time) : new Date();
    const planets = await horizonsClient.getPlanets(
      parseFloat(latitude),
      parseFloat(longitude),
      parseFloat(altitude),
      timestamp
    );

    const response = { planets, timestamp: timestamp.toISOString() };
    setCachedData(cacheKey, response, 300); // Cache for 5 minutes

    res.json(response);
  } catch (error) {
    console.error('Error fetching planets:', error);
    res.status(500).json({ error: 'Failed to fetch planet data', message: error.message });
  }
});

// Get satellite positions
router.get('/satellites', async (req, res) => {
  try {
    const { latitude, longitude, altitude = 0, time } = req.query;
    
    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const cacheKey = `satellites_${latitude}_${longitude}_${time || 'now'}`;
    const cached = getCachedData(cacheKey);
    
    if (cached) {
      return res.json({ ...cached, cached: true });
    }

    const timestamp = time ? new Date(time) : new Date();
    const satellites = await horizonsClient.getSatellites(
      parseFloat(latitude),
      parseFloat(longitude),
      parseFloat(altitude),
      timestamp
    );

    const response = { satellites, timestamp: timestamp.toISOString() };
    setCachedData(cacheKey, response, 60); // Cache for 1 minute

    res.json(response);
  } catch (error) {
    console.error('Error fetching satellites:', error);
    res.status(500).json({ error: 'Failed to fetch satellite data', message: error.message });
  }
});

module.exports = router;
