import React, { useState, useEffect } from 'react';
import { Search, X, Star, Globe, Satellite } from 'lucide-react';
import { useUI } from '../contexts/UIContext';
import { useSkyData } from '../contexts/SkyDataContext';
import { searchCelestialObjects } from '../services/astronomyAPI';

const SearchPanel = () => {
  const { showSearch, togglePanel } = useUI();
  const { stars, planets, constellations, setSelectedObject } = useSkyData();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      setIsSearching(true);
      const results = searchCelestialObjects(searchQuery, stars, planets, constellations);
      setSearchResults(results);
      setIsSearching(false);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, stars, planets, constellations]);

  const handleObjectSelect = (object) => {
    setSelectedObject(object);
    togglePanel('search');
    togglePanel('details');
  };

  const getObjectIcon = (type) => {
    switch (type) {
      case 'star':
        return <Star size={16} className="text-yellow-400" />;
      case 'planet':
        return <Globe size={16} className="text-blue-400" />;
      case 'constellation':
        return <Star size={16} className="text-purple-400" />;
      case 'satellite':
        return <Satellite size={16} className="text-green-400" />;
      default:
        return <Star size={16} className="text-gray-400" />;
    }
  };

  const popularObjects = [
    { name: 'Sirius', type: 'star', description: 'Brightest star in the night sky' },
    { name: 'Jupiter', type: 'planet', description: 'Largest planet in our solar system' },
    { name: 'Orion', type: 'constellation', description: 'The Hunter constellation' },
    { name: 'Vega', type: 'star', description: 'Bright star in Lyra' },
    { name: 'Mars', type: 'planet', description: 'The Red Planet' },
    { name: 'Ursa Major', type: 'constellation', description: 'The Great Bear' }
  ];

  if (!showSearch) return null;

  return (
    <div className="fixed top-4 left-4 z-50 w-80">
      <div className="control-panel rounded-lg p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold flex items-center">
            <Search className="mr-2" size={16} />
            Search Sky Objects
          </h3>
          <button
            onClick={() => togglePanel('search')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stars, planets, constellations..."
            className="w-full bg-gray-700 text-white px-4 py-2 pl-10 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
        </div>

        {/* Search Results */}
        {searchQuery.trim().length > 1 && (
          <div className="mb-4">
            <h4 className="text-gray-300 text-sm font-medium mb-2">Search Results</h4>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {isSearching ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mx-auto"></div>
                </div>
              ) : searchResults.length > 0 ? (
                searchResults.map((object, index) => (
                  <button
                    key={index}
                    onClick={() => handleObjectSelect(object)}
                    className="w-full text-left p-2 rounded hover:bg-gray-700 transition-colors flex items-center space-x-3"
                  >
                    {getObjectIcon(object.type)}
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{object.name}</div>
                      <div className="text-gray-400 text-xs capitalize">{object.type}</div>
                    </div>
                    {object.magnitude !== undefined && (
                      <div className="text-gray-400 text-xs">
                        mag {object.magnitude.toFixed(1)}
                      </div>
                    )}
                  </button>
                ))
              ) : (
                <div className="text-gray-400 text-sm text-center py-2">
                  No objects found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        )}

        {/* Popular Objects */}
        {searchQuery.trim().length <= 1 && (
          <div>
            <h4 className="text-gray-300 text-sm font-medium mb-2">Popular Objects</h4>
            <div className="space-y-1">
              {popularObjects.map((object, index) => (
                <button
                  key={index}
                  onClick={() => setSearchQuery(object.name)}
                  className="w-full text-left p-2 rounded hover:bg-gray-700 transition-colors flex items-center space-x-3"
                >
                  {getObjectIcon(object.type)}
                  <div className="flex-1">
                    <div className="text-white text-sm font-medium">{object.name}</div>
                    <div className="text-gray-400 text-xs">{object.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Tips */}
        <div className="mt-4 pt-3 border-t border-gray-600">
          <div className="text-gray-400 text-xs">
            <p className="mb-1">💡 <strong>Search Tips:</strong></p>
            <p>• Try star names like "Sirius" or "Vega"</p>
            <p>• Search planets: "Mars", "Jupiter", "Saturn"</p>
            <p>• Find constellations: "Orion", "Ursa Major"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPanel;
