const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const ephemerisRoutes = require('./routes/ephemeris');
const starsRoutes = require('./routes/stars');
const cache = require('./middleware/cache');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/ephemeris', ephemerisRoutes);
app.use('/api/stars', starsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

app.listen(PORT, () => {
  console.log(`Ephemeris server running on port ${PORT}`);
});
