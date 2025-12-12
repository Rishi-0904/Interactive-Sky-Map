import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, X, Star, Circle } from 'lucide-react';
import { starCatalog } from '../data/starCatalog';
import { constellationData } from '../data/constellations';

const SearchPanel = ({ onSelectObject }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const planets = [
    { name: 'Mercury', type: 'planet' },
    { name: 'Venus', type: 'planet' },
    { name: 'Mars', type: 'planet' },
    { name: 'Jupiter', type: 'planet' },
    { name: 'Saturn', type: 'planet' },
    { name: 'Uranus', type: 'planet' },
    { name: 'Neptune', type: 'planet' },
    { name: 'Moon', type: 'moon' }
  ];

  const allObjects = useMemo(() => {
    const stars = starCatalog
      .filter(star => star.name)
      .map(star => ({ ...star, type: 'star' }));

    const constellations = constellationData.map(c => ({
      name: c.name,
      commonName: c.commonName,
      type: 'constellation'
    }));

    return [...planets, ...stars, ...constellations];
  }, []);

  const filteredResults = useMemo(() => {
    if (!searchTerm) return [];

    const term = searchTerm.toLowerCase();
    return allObjects.filter(obj =>
      obj.name?.toLowerCase().includes(term) ||
      obj.commonName?.toLowerCase().includes(term)
    ).slice(0, 10);
  }, [searchTerm, allObjects]);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed top-6 right-6 bg-slate-800/90 backdrop-blur-lg text-white px-4 py-3 rounded-lg hover:bg-slate-700 transition-all shadow-xl border border-cyan-500/30 flex items-center gap-2"
      >
        <SearchIcon className="w-5 h-5" />
        <span>Search Sky</span>
      </button>
    );
  }

  return (
    <div className="fixed top-6 right-6 bg-slate-900/95 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-cyan-500/30 w-96 max-h-[600px] overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-cyan-300 font-bold text-lg flex items-center gap-2">
          <SearchIcon className="w-5 h-5" />
          Search Celestial Objects
        </h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search stars, planets, constellations..."
          className="w-full bg-slate-800/50 text-white px-4 py-3 rounded-lg border border-cyan-500/30 focus:border-cyan-500 focus:outline-none placeholder-gray-400"
          autoFocus
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {searchTerm && filteredResults.length === 0 && (
          <div className="text-center text-gray-400 py-8">
            No results found for "{searchTerm}"
          </div>
        )}

        {filteredResults.map((obj, index) => (
          <button
            key={`${obj.type}-${obj.name || index}`}
            onClick={() => {
              onSelectObject(obj);
              setSearchTerm('');
            }}
            className="w-full text-left p-3 bg-slate-800/30 hover:bg-slate-700/50 rounded-lg transition-all border border-transparent hover:border-cyan-500/30 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-cyan-600/20 transition-colors">
                {obj.type === 'star' && <Star className="w-4 h-4 text-yellow-300" />}
                {obj.type === 'planet' && <Circle className="w-4 h-4 text-orange-300" />}
                {obj.type === 'moon' && <Circle className="w-4 h-4 text-blue-200" />}
                {obj.type === 'constellation' && <span className="text-cyan-300">✨</span>}
              </div>
              <div className="flex-1">
                <div className="text-white font-medium">{obj.name}</div>
                {obj.commonName && (
                  <div className="text-xs text-gray-400">{obj.commonName}</div>
                )}
                <div className="text-xs text-cyan-400 capitalize">{obj.type}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {!searchTerm && (
        <div className="mt-4 text-sm text-gray-400 space-y-2">
          <div className="font-medium text-cyan-300 mb-2">Quick Tips:</div>
          <div>• Search for stars: "Sirius", "Vega", "Polaris"</div>
          <div>• Search for planets: "Mars", "Jupiter", "Saturn"</div>
          <div>• Search for constellations: "Orion", "Ursa Major"</div>
        </div>
      )}
    </div>
  );
};

export default SearchPanel;
