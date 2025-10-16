import React, { useState } from 'react';
import { MapPin, Navigation, X } from 'lucide-react';
import { useLocation } from '../contexts/LocationContext';

const LocationModal = ({ onLocationSet }) => {
  const { getCurrentLocation, setCustomLocation, loading, error } = useLocation();
  const [customLat, setCustomLat] = useState('');
  const [customLng, setCustomLng] = useState('');
  const [locationName, setLocationName] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  const handleCurrentLocation = () => {
    getCurrentLocation();
  };

  const handleCustomLocation = (e) => {
    e.preventDefault();
    const lat = parseFloat(customLat);
    const lng = parseFloat(customLng);
    
    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      alert('Please enter valid coordinates (Latitude: -90 to 90, Longitude: -180 to 180)');
      return;
    }
    
    setCustomLocation(lat, lng, locationName);
    onLocationSet();
  };

  const popularLocations = [
    { name: 'New York City', lat: 40.7128, lng: -74.0060 },
    { name: 'London', lat: 51.5074, lng: -0.1278 },
    { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
    { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
    { name: 'Cairo', lat: 30.0444, lng: 31.2357 },
    { name: 'São Paulo', lat: -23.5505, lng: -46.6333 }
  ];

  const handlePopularLocation = (location) => {
    setCustomLocation(location.lat, location.lng, location.name);
    onLocationSet();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-space-blue rounded-lg p-6 max-w-md w-full glass-effect">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <MapPin className="mr-2" />
            Set Your Location
          </h2>
        </div>
        
        <p className="text-gray-300 mb-6">
          To show you the accurate night sky, we need to know your location.
        </p>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded p-3 mb-4">
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          {/* Current Location Button */}
          <button
            onClick={handleCurrentLocation}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-3 px-4 rounded-lg flex items-center justify-center transition-colors"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
            ) : (
              <Navigation className="mr-2" size={20} />
            )}
            Use Current Location
          </button>

          {/* Popular Locations */}
          <div>
            <h3 className="text-white font-semibold mb-2">Popular Locations</h3>
            <div className="grid grid-cols-2 gap-2">
              {popularLocations.map((location) => (
                <button
                  key={location.name}
                  onClick={() => handlePopularLocation(location)}
                  className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-3 rounded text-sm transition-colors"
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Location Toggle */}
          <button
            onClick={() => setShowCustomForm(!showCustomForm)}
            className="w-full text-blue-400 hover:text-blue-300 py-2 text-sm transition-colors"
          >
            {showCustomForm ? 'Hide' : 'Enter'} Custom Coordinates
          </button>

          {/* Custom Location Form */}
          {showCustomForm && (
            <form onSubmit={handleCustomLocation} className="space-y-3">
              <div>
                <label className="block text-gray-300 text-sm mb-1">Location Name (Optional)</label>
                <input
                  type="text"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="e.g., My Observatory"
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 text-sm mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={customLat}
                    onChange={(e) => setCustomLat(e.target.value)}
                    placeholder="40.7128"
                    required
                    className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={customLng}
                    onChange={(e) => setCustomLng(e.target.value)}
                    placeholder="-74.0060"
                    required
                    className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors"
              >
                Set Location
              </button>
            </form>
          )}
        </div>

        <div className="mt-6 text-xs text-gray-400 text-center">
          Your location data is only used to calculate celestial positions and is not stored or shared.
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
