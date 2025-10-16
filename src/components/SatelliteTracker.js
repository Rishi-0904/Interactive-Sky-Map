import React, { useState, useEffect } from 'react';
import { Satellite, X, Eye, Clock } from 'lucide-react';

const SatelliteTracker = ({ isVisible, onClose }) => {
  const [satellites, setSatellites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedSatellite, setSelectedSatellite] = useState(null);

  // Mock satellite data - in production, you'd use APIs like N2YO
  const mockSatellites = [
    {
      id: 25544,
      name: 'International Space Station (ISS)',
      altitude: 408,
      velocity: 27600,
      nextPass: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      magnitude: -3.0,
      visible: true,
      azimuth: 180,
      elevation: 45
    },
    {
      id: 20580,
      name: 'Hubble Space Telescope',
      altitude: 547,
      velocity: 27300,
      nextPass: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
      magnitude: 2.0,
      visible: false,
      azimuth: 90,
      elevation: -10
    },
    {
      id: 43013,
      name: 'Starlink-1007',
      altitude: 550,
      velocity: 27200,
      nextPass: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour from now
      magnitude: 4.5,
      visible: true,
      azimuth: 270,
      elevation: 30
    }
  ];

  useEffect(() => {
    if (isVisible) {
      fetchSatellites();
    }
  }, [isVisible]);

  const fetchSatellites = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSatellites(mockSatellites);
    } catch (error) {
      console.error('Error fetching satellites:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNextPass = (date) => {
    const now = new Date();
    const diffMs = date - now;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffHours > 0) {
      return `${diffHours}h ${diffMinutes}m`;
    } else {
      return `${diffMinutes}m`;
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 right-4 z-50 w-80">
      <div className="control-panel rounded-lg p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold flex items-center">
            <Satellite className="mr-2" size={16} />
            Satellite Tracker
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-gray-300 text-sm">Loading satellites...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {satellites.map((satellite) => (
              <div
                key={satellite.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  satellite.visible
                    ? 'bg-green-900 bg-opacity-30 border-green-500'
                    : 'bg-gray-700 border-gray-600'
                } hover:bg-opacity-50`}
                onClick={() => setSelectedSatellite(satellite)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-white font-medium text-sm">{satellite.name}</h4>
                    <div className="text-gray-300 text-xs mt-1 space-y-1">
                      <div className="flex justify-between">
                        <span>Altitude:</span>
                        <span>{satellite.altitude} km</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Velocity:</span>
                        <span>{satellite.velocity.toLocaleString()} km/h</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Next Pass:</span>
                        <span>{formatNextPass(satellite.nextPass)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-3 flex flex-col items-end">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      satellite.visible
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-600 text-gray-300'
                    }`}>
                      {satellite.visible ? 'Visible' : 'Hidden'}
                    </div>
                    {satellite.magnitude && (
                      <div className="text-gray-400 text-xs mt-1">
                        mag {satellite.magnitude.toFixed(1)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Satellite Details Modal */}
        {selectedSatellite && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60 p-4">
            <div className="bg-space-blue rounded-lg p-6 max-w-md w-full glass-effect">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold flex items-center">
                  <Satellite className="mr-2" size={18} />
                  {selectedSatellite.name}
                </h3>
                <button
                  onClick={() => setSelectedSatellite(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">NORAD ID:</span>
                    <div className="text-white font-mono">{selectedSatellite.id}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Status:</span>
                    <div className={`font-medium ${
                      selectedSatellite.visible ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {selectedSatellite.visible ? 'Currently Visible' : 'Below Horizon'}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400">Altitude:</span>
                    <div className="text-white">{selectedSatellite.altitude} km</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Velocity:</span>
                    <div className="text-white">{selectedSatellite.velocity.toLocaleString()} km/h</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Azimuth:</span>
                    <div className="text-white font-mono">{selectedSatellite.azimuth}°</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Elevation:</span>
                    <div className="text-white font-mono">{selectedSatellite.elevation}°</div>
                  </div>
                </div>

                <div className="bg-gray-700 rounded-lg p-3">
                  <div className="flex items-center mb-2">
                    <Clock className="mr-2 text-blue-400" size={16} />
                    <span className="text-white font-medium">Next Pass</span>
                  </div>
                  <div className="text-gray-300 text-sm">
                    <div>Time: {selectedSatellite.nextPass.toLocaleString()}</div>
                    <div>In: {formatNextPass(selectedSatellite.nextPass)}</div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      // Track satellite in main view
                      console.log('Track satellite:', selectedSatellite.name);
                      setSelectedSatellite(null);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors flex items-center justify-center space-x-2"
                  >
                    <Eye size={16} />
                    <span>Track</span>
                  </button>
                  <button
                    onClick={() => {
                      // Set notification for next pass
                      console.log('Set notification for:', selectedSatellite.name);
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors"
                  >
                    Notify
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="mt-4 pt-3 border-t border-gray-600">
          <div className="text-gray-400 text-xs">
            <p>💡 <strong>Satellite Tracking:</strong></p>
            <p>• Green = Currently visible</p>
            <p>• Click for detailed information</p>
            <p>• Times shown in local timezone</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SatelliteTracker;
