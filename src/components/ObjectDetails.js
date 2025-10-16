import React, { useState, useEffect } from 'react';
import { 
  X, 
  Star, 
  Globe, 
  Satellite, 
  MapPin, 
  Eye, 
  BookOpen,
  ExternalLink,
  Share2
} from 'lucide-react';
import { useSkyData } from '../contexts/SkyDataContext';
import { useUI } from '../contexts/UIContext';
import { getObjectDetails } from '../services/astronomyAPI';

const ObjectDetails = () => {
  const { selectedObject, setSelectedObject } = useSkyData();
  const { showObjectDetails, togglePanel } = useUI();
  const [objectDetails, setObjectDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedObject) {
      fetchObjectDetails();
    }
  }, [selectedObject]);

  const fetchObjectDetails = async () => {
    if (!selectedObject) return;
    
    setLoading(true);
    try {
      const details = await getObjectDetails(selectedObject);
      setObjectDetails(details);
    } catch (error) {
      console.error('Failed to fetch object details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSelectedObject(null);
    if (showObjectDetails) {
      togglePanel('details');
    }
  };

  const getObjectIcon = (type) => {
    switch (type) {
      case 'star':
        return <Star className="text-yellow-400" size={24} />;
      case 'planet':
        return <Globe className="text-blue-400" size={24} />;
      case 'constellation':
        return <Star className="text-purple-400" size={24} />;
      case 'satellite':
        return <Satellite className="text-green-400" size={24} />;
      default:
        return <Star className="text-gray-400" size={24} />;
    }
  };

  const formatCoordinate = (value, type) => {
    if (value === undefined || value === null) return 'Unknown';
    
    if (type === 'ra') {
      const hours = Math.floor(value);
      const minutes = Math.floor((value - hours) * 60);
      const seconds = Math.floor(((value - hours) * 60 - minutes) * 60);
      return `${hours}h ${minutes}m ${seconds}s`;
    } else if (type === 'dec') {
      const degrees = Math.floor(Math.abs(value));
      const minutes = Math.floor((Math.abs(value) - degrees) * 60);
      const seconds = Math.floor(((Math.abs(value) - degrees) * 60 - minutes) * 60);
      const sign = value >= 0 ? '+' : '-';
      return `${sign}${degrees}° ${minutes}' ${seconds}"`;
    } else {
      return `${value.toFixed(1)}°`;
    }
  };

  if (!selectedObject) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-space-blue rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto glass-effect">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-3">
            {getObjectIcon(selectedObject.type)}
            <div>
              <h2 className="text-2xl font-bold text-white">{selectedObject.name}</h2>
              <p className="text-gray-300 capitalize">{selectedObject.type}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-gray-300">Loading details...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Eye className="mr-2" size={18} />
                Observation Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div>
                    <span className="text-gray-400">Right Ascension:</span>
                    <span className="text-white ml-2 font-mono">
                      {formatCoordinate(selectedObject.ra, 'ra')}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Declination:</span>
                    <span className="text-white ml-2 font-mono">
                      {formatCoordinate(selectedObject.dec, 'dec')}
                    </span>
                  </div>
                  {selectedObject.magnitude !== undefined && (
                    <div>
                      <span className="text-gray-400">Magnitude:</span>
                      <span className="text-white ml-2 font-mono">
                        {selectedObject.magnitude.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-gray-400">Altitude:</span>
                    <span className="text-white ml-2 font-mono">
                      {formatCoordinate(selectedObject.altitude, 'alt')}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Azimuth:</span>
                    <span className="text-white ml-2 font-mono">
                      {formatCoordinate(selectedObject.azimuth, 'az')}
                    </span>
                  </div>
                  {selectedObject.constellation && (
                    <div>
                      <span className="text-gray-400">Constellation:</span>
                      <span className="text-white ml-2">
                        {selectedObject.constellation}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Type-specific Information */}
            {selectedObject.type === 'star' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Star Properties</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {selectedObject.spectralClass && (
                    <div>
                      <span className="text-gray-400">Spectral Class:</span>
                      <span className="text-white ml-2 font-mono">
                        {selectedObject.spectralClass}
                      </span>
                    </div>
                  )}
                  {objectDetails?.distance && (
                    <div>
                      <span className="text-gray-400">Distance:</span>
                      <span className="text-white ml-2">
                        {objectDetails.distance}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedObject.type === 'planet' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Planet Information</h3>
                <div className="text-sm">
                  <div className="mb-2">
                    <span className="text-gray-400">Current Magnitude:</span>
                    <span className="text-white ml-2 font-mono">
                      {selectedObject.magnitude?.toFixed(2) || 'Unknown'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {selectedObject.type === 'constellation' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Constellation Details</h3>
                <div className="text-sm">
                  {selectedObject.stars && (
                    <div className="mb-2">
                      <span className="text-gray-400">Main Stars:</span>
                      <span className="text-white ml-2">
                        {selectedObject.stars.length} stars
                      </span>
                    </div>
                  )}
                  {selectedObject.season && (
                    <div className="mb-2">
                      <span className="text-gray-400">Best Season:</span>
                      <span className="text-white ml-2 capitalize">
                        {selectedObject.season}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            {objectDetails?.description && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <BookOpen className="mr-2" size={18} />
                  Description
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {objectDetails.description}
                </p>
              </div>
            )}

            {/* Mythology */}
            {(selectedObject.mythology || objectDetails?.mythology) && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Mythology & History</h3>
                <p className="text-gray-300 leading-relaxed">
                  {selectedObject.mythology || objectDetails.mythology}
                </p>
              </div>
            )}

            {/* Visibility Status */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                <MapPin className="mr-2" size={18} />
                Current Visibility
              </h3>
              <div className="flex items-center space-x-4">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedObject.visible 
                    ? 'bg-green-600 text-white' 
                    : 'bg-red-600 text-white'
                }`}>
                  {selectedObject.visible ? 'Visible' : 'Below Horizon'}
                </div>
                {selectedObject.altitude !== undefined && (
                  <div className="text-gray-300 text-sm">
                    {selectedObject.altitude > 0 
                      ? `${selectedObject.altitude.toFixed(1)}° above horizon`
                      : `${Math.abs(selectedObject.altitude).toFixed(1)}° below horizon`
                    }
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4 border-t border-gray-600">
              <button
                onClick={() => {
                  // Center view on object
                  console.log('Center on object:', selectedObject.name);
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors flex items-center justify-center space-x-2"
              >
                <Eye size={16} />
                <span>Center View</span>
              </button>
              
              <button
                onClick={() => {
                  // Share object
                  if (navigator.share) {
                    navigator.share({
                      title: `${selectedObject.name} - Interactive SkyMap`,
                      text: `Check out ${selectedObject.name} in the night sky!`,
                      url: window.location.href
                    });
                  }
                }}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors flex items-center justify-center space-x-2"
              >
                <Share2 size={16} />
                <span>Share</span>
              </button>

              <button
                onClick={() => {
                  // Open external resources
                  const searchQuery = encodeURIComponent(selectedObject.name);
                  window.open(`https://en.wikipedia.org/wiki/${searchQuery}`, '_blank');
                }}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded transition-colors flex items-center justify-center space-x-2"
              >
                <ExternalLink size={16} />
                <span>Learn More</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ObjectDetails;
