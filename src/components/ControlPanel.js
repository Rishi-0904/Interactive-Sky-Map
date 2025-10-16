import React, { useState } from 'react';
import { 
  Settings, 
  Search, 
  Clock, 
  Eye, 
  EyeOff, 
  Layers, 
  Share2, 
  Download,
  Moon,
  Sun,
  Satellite,
  Star,
  Globe
} from 'lucide-react';
import { useSkyData } from '../contexts/SkyDataContext';
import { useUI } from '../contexts/UIContext';
import { useLocation } from '../contexts/LocationContext';
import { shareCurrentView, exportSkyChart } from '../utils/sharing';
import SatelliteTracker from './SatelliteTracker';

const ControlPanel = ({ nightMode, setNightMode }) => {
  const [showOverlays, setShowOverlays] = useState(false);
  const [showSatellites, setShowSatellites] = useState(false);
  const { overlays, toggleOverlay, currentTime, selectedObject } = useSkyData();
  const { togglePanel } = useUI();
  const { location } = useLocation();

  const overlayOptions = [
    { key: 'constellations', label: 'Constellation Lines', icon: Star },
    { key: 'ecliptic', label: 'Ecliptic Line', icon: Globe },
    { key: 'deepSky', label: 'Deep Sky Objects', icon: Eye },
    { key: 'satellites', label: 'Satellites', icon: Satellite },
    { key: 'planetLabels', label: 'Planet Labels', icon: Globe },
    { key: 'starLabels', label: 'Star Labels', icon: Star }
  ];

  return (
    <>
      {/* Main Control Panel */}
      <div className="fixed top-4 right-4 z-40">
        <div className="control-panel rounded-lg p-2 space-y-2">
          {/* Search Button */}
          <button
            onClick={() => togglePanel('search')}
            className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Search Objects"
          >
            <Search size={20} />
          </button>

          {/* Time Controls Button */}
          <button
            onClick={() => togglePanel('time')}
            className="w-12 h-12 bg-purple-600 hover:bg-purple-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Time Controls"
          >
            <Clock size={20} />
          </button>

          {/* Overlay Toggle Button */}
          <button
            onClick={() => setShowOverlays(!showOverlays)}
            className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Toggle Overlays"
          >
            <Layers size={20} />
          </button>

          {/* Night Mode Toggle */}
          <button
            onClick={() => setNightMode(!nightMode)}
            className="w-12 h-12 bg-orange-600 hover:bg-orange-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Toggle Night Mode"
          >
            {nightMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Satellite Tracker Button */}
          <button
            onClick={() => setShowSatellites(!showSatellites)}
            className="w-12 h-12 bg-cyan-600 hover:bg-cyan-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Satellite Tracker"
          >
            <Satellite size={20} />
          </button>

          {/* Share Button */}
          <button
            onClick={async () => {
              const result = await shareCurrentView(location, currentTime, selectedObject);
              if (result.success) {
                console.log('Shared successfully');
              }
            }}
            className="w-12 h-12 bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Share View"
          >
            <Share2 size={20} />
          </button>

          {/* Export Button */}
          <button
            onClick={() => {
              const canvasRef = { current: document.querySelector('canvas') };
              exportSkyChart(canvasRef, location, currentTime);
            }}
            className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded-lg flex items-center justify-center text-white transition-colors"
            title="Export Chart"
          >
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Overlay Controls Panel */}
      {showOverlays && (
        <div className="fixed top-4 right-20 z-40">
          <div className="control-panel rounded-lg p-4 w-64">
            <h3 className="text-white font-semibold mb-3 flex items-center">
              <Layers className="mr-2" size={16} />
              Display Options
            </h3>
            <div className="space-y-2">
              {overlayOptions.map(({ key, label, icon: Icon }) => (
                <label key={key} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={overlays[key]}
                    onChange={() => toggleOverlay(key)}
                    className="form-checkbox h-4 w-4 text-blue-600 rounded"
                  />
                  <Icon size={16} className="text-gray-300" />
                  <span className="text-gray-300 text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Info Panel */}
      <div className="fixed bottom-4 left-4 z-40">
        <div className="control-panel rounded-lg p-4 max-w-sm">
          <h3 className="text-white font-semibold mb-2">Interactive SkyMap</h3>
          <div className="text-gray-300 text-sm space-y-1">
            <p>• Drag to rotate the sky view</p>
            <p>• Scroll to zoom in/out</p>
            <p>• Click objects for details</p>
            <p>• Use controls to explore time and overlays</p>
          </div>
        </div>
      </div>

      {/* Compass */}
      <div className="fixed bottom-4 right-4 z-40">
        <div className="control-panel rounded-full p-3 w-20 h-20 flex items-center justify-center">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 border-2 border-gray-400 rounded-full"></div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-0 h-0 border-l-2 border-r-2 border-b-4 border-transparent border-b-red-500"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-white font-bold">N</div>
          </div>
        </div>
      </div>

      {/* Satellite Tracker */}
      <SatelliteTracker 
        isVisible={showSatellites} 
        onClose={() => setShowSatellites(false)} 
      />
    </>
  );
};

export default ControlPanel;
