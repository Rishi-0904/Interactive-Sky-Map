import React, { useState, useEffect } from 'react';
import ThreeSkyMap from './components/ThreeSkyMap';
import ControlPanel from './components/ControlPanel';
import LocationModal from './components/LocationModal';
import ObjectDetails from './components/ObjectDetails';
import SearchPanel from './components/SearchPanel';
import TimeControls from './components/TimeControls';
import ExportShare from './components/ExportShare';
import { LocationProvider } from './contexts/LocationContext';
import { SkyDataProvider } from './contexts/SkyDataContext';
import { UIProvider } from './contexts/UIContext';
import { parseURLParams } from './utils/sharing';

function App() {
  const [isLocationSet, setIsLocationSet] = useState(false);
  const [nightMode, setNightMode] = useState(true);
  const [urlParams, setUrlParams] = useState(null);

  useEffect(() => {
    // Parse URL parameters for shared views
    const params = parseURLParams();
    if (params.location) {
      setUrlParams(params);
      setIsLocationSet(true);
    }
  }, []);

  useEffect(() => {
    // Apply night mode class to document
    if (nightMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [nightMode]);

  return (
    <LocationProvider>
      <SkyDataProvider>
        <UIProvider>
          <div className={`min-h-screen ${nightMode ? 'bg-space-dark' : 'bg-blue-900'} text-white relative overflow-hidden`}>

            {/* Main Sky View */}
            <ThreeSkyMap />

            {/* Control Panels */}
            <ControlPanel
              nightMode={nightMode}
              setNightMode={setNightMode}
            />

            {/* Export/Share Panel */}
            <ExportShare />

            {/* Search Panel */}
            <SearchPanel />

            {/* Time Controls */}
            <TimeControls />

            {/* Object Details Modal */}
            <ObjectDetails />

            {/* Location Setup Modal */}
            {!isLocationSet && (
              <LocationModal onLocationSet={() => setIsLocationSet(true)} />
            )}

            {/* Loading Overlay */}
            <div id="loading-overlay" className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p>Loading celestial data...</p>
              </div>
            </div>

          </div>
        </UIProvider>
      </SkyDataProvider>
    </LocationProvider>
  );
}

export default App;
