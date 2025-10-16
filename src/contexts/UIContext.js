import React, { createContext, useContext, useState } from 'react';

const UIContext = createContext();

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};

export const UIProvider = ({ children }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [showTimeControls, setShowTimeControls] = useState(false);
  const [showObjectDetails, setShowObjectDetails] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [nightMode, setNightMode] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const togglePanel = (panelName) => {
    switch (panelName) {
      case 'search':
        setShowSearch(!showSearch);
        break;
      case 'time':
        setShowTimeControls(!showTimeControls);
        break;
      case 'details':
        setShowObjectDetails(!showObjectDetails);
        break;
      case 'settings':
        setShowSettings(!showSettings);
        break;
      default:
        break;
    }
  };

  const closeAllPanels = () => {
    setShowSearch(false);
    setShowTimeControls(false);
    setShowObjectDetails(false);
    setShowSettings(false);
  };

  const value = {
    showSearch,
    showTimeControls,
    showObjectDetails,
    showSettings,
    nightMode,
    zoom,
    rotation,
    setNightMode,
    setZoom,
    setRotation,
    togglePanel,
    closeAllPanels
  };

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
};
