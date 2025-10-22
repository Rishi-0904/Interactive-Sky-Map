const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Load star catalog
const catalogPath = path.join(__dirname, '../data/starCatalog.json');
let starCatalog = null;

try {
  const catalogData = fs.readFileSync(catalogPath, 'utf8');
  starCatalog = JSON.parse(catalogData);
} catch (error) {
  console.error('Failed to load star catalog:', error);
}

// Get star catalog
router.get('/', (req, res) => {
  if (!starCatalog) {
    return res.status(500).json({ error: 'Star catalog not available' });
  }

  const { magnitudeLimit = 6.5 } = req.query;
  const limit = parseFloat(magnitudeLimit);

  const filteredStars = starCatalog.stars.filter(star => star.magnitude <= limit);

  res.json({
    version: starCatalog.version,
    source: starCatalog.source,
    count: filteredStars.length,
    magnitudeLimit: limit,
    stars: filteredStars
  });
});

module.exports = router;
