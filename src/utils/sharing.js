// Sharing and export utilities
export const shareCurrentView = async (location, currentTime, selectedObject) => {
  const shareData = {
    title: 'Interactive SkyMap - Night Sky View',
    text: selectedObject 
      ? `Check out ${selectedObject.name} in the night sky!`
      : 'Explore the night sky with Interactive SkyMap',
    url: generateShareableURL(location, currentTime, selectedObject)
  };

  if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
      return { success: true };
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Error sharing:', error);
      }
      return { success: false, error: error.message };
    }
  } else {
    // Fallback to clipboard
    try {
      await navigator.clipboard.writeText(shareData.url);
      return { success: true, method: 'clipboard' };
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      return { success: false, error: 'Unable to share or copy link' };
    }
  }
};

export const generateShareableURL = (location, currentTime, selectedObject) => {
  const baseURL = window.location.origin + window.location.pathname;
  const params = new URLSearchParams();
  
  if (location) {
    params.set('lat', location.latitude.toFixed(6));
    params.set('lng', location.longitude.toFixed(6));
  }
  
  if (currentTime) {
    params.set('time', currentTime.toISOString());
  }
  
  if (selectedObject) {
    params.set('object', selectedObject.name);
    params.set('type', selectedObject.type);
  }
  
  return `${baseURL}?${params.toString()}`;
};

export const exportSkyChart = (canvasRef, location, currentTime) => {
  if (!canvasRef.current) return;
  
  try {
    // Create a new canvas for export with metadata
    const exportCanvas = document.createElement('canvas');
    const exportCtx = exportCanvas.getContext('2d');
    const originalCanvas = canvasRef.current;
    
    // Set export canvas size
    exportCanvas.width = originalCanvas.width;
    exportCanvas.height = originalCanvas.height;
    
    // Copy the sky view
    exportCtx.drawImage(originalCanvas, 0, 0);
    
    // Add metadata overlay
    exportCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    exportCtx.fillRect(10, 10, 300, 80);
    
    exportCtx.fillStyle = 'white';
    exportCtx.font = '14px Arial';
    exportCtx.fillText('Interactive SkyMap', 20, 30);
    
    if (location) {
      exportCtx.font = '12px Arial';
      exportCtx.fillText(`Location: ${location.latitude.toFixed(2)}°, ${location.longitude.toFixed(2)}°`, 20, 50);
    }
    
    if (currentTime) {
      exportCtx.fillText(`Time: ${currentTime.toLocaleString()}`, 20, 70);
    }
    
    // Download the image
    const link = document.createElement('a');
    link.download = `skymap-${new Date().toISOString().split('T')[0]}.png`;
    link.href = exportCanvas.toDataURL();
    link.click();
    
    return { success: true };
  } catch (error) {
    console.error('Error exporting chart:', error);
    return { success: false, error: error.message };
  }
};

export const parseURLParams = () => {
  const params = new URLSearchParams(window.location.search);
  const result = {};
  
  const lat = params.get('lat');
  const lng = params.get('lng');
  if (lat && lng) {
    result.location = {
      latitude: parseFloat(lat),
      longitude: parseFloat(lng)
    };
  }
  
  const time = params.get('time');
  if (time) {
    result.time = new Date(time);
  }
  
  const object = params.get('object');
  const type = params.get('type');
  if (object && type) {
    result.selectedObject = { name: object, type };
  }
  
  return result;
};
