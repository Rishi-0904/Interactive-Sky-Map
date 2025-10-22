# Real Sky Ephemeris Integration

This document explains the real-time ephemeris integration for displaying the actual night sky.

## Architecture

### Backend Server (`server/`)
- **Express API** serving real-time celestial data
- **JPL Horizons integration** for accurate planet positions
- **Enhanced star catalog** with Hipparcos IDs and metadata
- **Caching layer** to minimize API calls and improve performance

### Frontend Updates (`src/services/astronomyAPI.js`)
- Fetches star catalog from backend
- Queries real planet positions via backend proxy
- Maintains fallback to simplified calculations if backend unavailable
- Uses `calculateCelestialPosition()` to transform RA/Dec to altitude/azimuth

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

This installs both frontend and backend dependencies:
- `express` - Backend web server
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `concurrently` - Run frontend and backend simultaneously

### 2. Configure Environment Variables

Add to your `.env` file:
```env
REACT_APP_NASA_API_KEY=Q4mWYCMjcoOdWsN2RExcRp512kaqPkQhtkoEWYeh
REACT_APP_BACKEND_URL=http://localhost:5000
PORT=5000
```

### 3. Generate Star Catalog (Optional)
```bash
npm run generate-catalog
```

This creates `server/data/starCatalog.json` with enhanced star data.

### 4. Run the Application

**Development mode (recommended):**
```bash
npm run dev
```
This starts both the backend server (port 5000) and frontend (port 3000) concurrently.

**Or run separately:**
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm start
```

## API Endpoints

### Backend Endpoints

#### `GET /api/stars`
Fetch star catalog with optional magnitude filtering.

**Query Parameters:**
- `magnitudeLimit` (optional, default: 6.5) - Maximum magnitude to return

**Response:**
```json
{
  "version": "1.0",
  "source": "Hipparcos",
  "count": 55,
  "magnitudeLimit": 6.5,
  "stars": [
    {
      "id": "HIP32349",
      "name": "Sirius",
      "ra": 6.7525,
      "dec": -16.7161,
      "magnitude": -1.46,
      "spectralClass": "A1V",
      "constellation": "Canis Major",
      "distance": 8.6
    }
  ]
}
```

#### `GET /api/ephemeris/planets`
Fetch real-time planet positions from JPL Horizons.

**Query Parameters:**
- `latitude` (required) - Observer latitude in degrees
- `longitude` (required) - Observer longitude in degrees
- `altitude` (optional, default: 0) - Observer altitude in meters
- `time` (optional, default: now) - ISO 8601 timestamp

**Response:**
```json
{
  "planets": [
    {
      "name": "Mars",
      "ra": 10.5,
      "dec": 15.2,
      "raApp": 10.52,
      "decApp": 15.18,
      "azimuth": 180.5,
      "altitude": 45.2,
      "magnitude": 1.5,
      "distance": 1.52,
      "visible": true
    }
  ],
  "timestamp": "2025-10-22T13:15:00.000Z",
  "cached": false
}
```

#### `GET /api/ephemeris/satellites`
Fetch satellite positions (placeholder for N2YO integration).

**Query Parameters:** Same as planets endpoint

**Response:**
```json
{
  "satellites": [],
  "timestamp": "2025-10-22T13:15:00.000Z"
}
```

## Data Flow

1. **User opens app** → Location modal appears
2. **User sets location** → Frontend stores lat/lon
3. **Frontend requests data:**
   - Fetches star catalog from `/api/stars` (cached after first load)
   - Fetches planet positions from `/api/ephemeris/planets`
   - Fetches satellite data from `/api/ephemeris/satellites`
4. **Backend processes:**
   - Star catalog: Served from preprocessed JSON
   - Planets: Queries JPL Horizons API with user location/time
   - Parses CSV response and extracts RA/Dec, altitude, azimuth
   - Caches results for 5 minutes
5. **Frontend renders:**
   - Transforms RA/Dec to screen coordinates
   - Applies zoom, rotation, and overlays
   - Updates canvas with real sky positions

## Caching Strategy

- **Star catalog:** Cached in frontend after first fetch (static data)
- **Planet positions:** Cached in backend for 5 minutes per location/time
- **Satellites:** Cached for 1 minute (more dynamic)

## JPL Horizons Integration

### Planet Query Format
```
https://ssd.jpl.nasa.gov/api/horizons.api?
  format=json
  &COMMAND='499'                    # Mars NAIF ID
  &CENTER='coord@399'               # Earth center
  &SITE_COORD='lon,lat,alt'         # Observer location
  &MAKE_EPHEM='YES'
  &TABLE_TYPE='OBSERVER'
  &START_TIME='2025-10-22 00:00'
  &STOP_TIME='2025-10-22 00:01'
  &STEP_SIZE='30 m'
  &CSV_FORMAT='YES'
  &ANG_FORMAT='DEG'
```

### Planet NAIF IDs
- Mercury: 199
- Venus: 299
- Mars: 499
- Jupiter: 599
- Saturn: 699
- Uranus: 799
- Neptune: 899

## Troubleshooting

### Backend not starting
- Check port 5000 is not in use
- Verify `.env` file exists with correct variables
- Run `npm install` to ensure dependencies are installed

### No planets showing
- Check browser console for API errors
- Verify backend is running on port 5000
- Check JPL Horizons API is accessible (may have rate limits)
- Fallback to simplified calculation if backend fails

### Stars not appearing
- Verify star catalog was generated: `npm run generate-catalog`
- Check `server/data/starCatalog.json` exists
- Ensure backend `/api/stars` endpoint returns data

### CORS errors
- Ensure backend has `cors` middleware enabled
- Check `REACT_APP_BACKEND_URL` matches backend port

## Future Enhancements

1. **N2YO Integration** - Real satellite tracking (ISS, Starlink, etc.)
2. **Expanded Star Catalog** - Load full Hipparcos/Tycho-2 catalog (2.5M+ stars)
3. **Deep Sky Objects** - Add Messier/NGC catalog
4. **Moon Phases** - Calculate and display lunar phase
5. **Solar System Bodies** - Add asteroids, comets, dwarf planets
6. **Redis Caching** - Replace in-memory cache for production
7. **Rate Limiting** - Protect backend from excessive requests
8. **WebSocket Updates** - Real-time position updates

## Validation

Compare rendered sky with:
- **Stellarium** (desktop planetarium)
- **SkySafari** (mobile app)
- **In-The-Sky.org** (web-based)

For a given location and time, verify:
- Star positions match (±1 degree acceptable)
- Planet positions match (±0.5 degree for accuracy)
- Visible objects are correctly shown/hidden based on altitude

## Performance Notes

- Backend queries JPL Horizons sequentially for each planet (~7 requests)
- Total planet fetch time: 5-15 seconds (first request)
- Subsequent requests served from cache (< 100ms)
- Star catalog loaded once and cached in frontend
- Canvas rendering optimized for 2000 visible stars
