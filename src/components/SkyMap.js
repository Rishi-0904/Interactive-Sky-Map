import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useSkyData } from '../contexts/SkyDataContext';
import { useLocation } from '../contexts/LocationContext';
import { useUI } from '../contexts/UIContext';

const SkyMap = () => {
  const canvasRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const { stars, planets, constellations, overlays, setSelectedObject } = useSkyData();
  const { location } = useLocation();
  const { zoom, rotation, setZoom, setRotation } = useUI();

  const handleWheel = useCallback((e) => {
    if (e.cancelable) {
      e.preventDefault();
    }
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(prev => Math.max(0.5, Math.min(3, prev * zoomFactor)));
  }, [setZoom]);

  useEffect(() => {
    if (canvasRef.current && location) {
      drawSky();
    }
  }, [stars, planets, constellations, overlays, zoom, rotation, location]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const listener = (event) => handleWheel(event);
    canvas.addEventListener('wheel', listener, { passive: false });

    return () => {
      canvas.removeEventListener('wheel', listener);
    };
  }, [handleWheel]);

  const drawSky = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;

    // Create realistic night sky gradient
    const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height)/2);
    gradient.addColorStop(0, '#0f0f23'); // Deep night blue at zenith
    gradient.addColorStop(0.7, '#1a1a2e'); // Darker towards horizon
    gradient.addColorStop(1, '#000000'); // Black at horizon
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add subtle Milky Way effect
    drawMilkyWay(ctx, width, height);

    // Save context for transformations
    ctx.save();
    
    // Apply zoom and rotation
    ctx.translate(width/2, height/2);
    ctx.scale(zoom, zoom);
    ctx.rotate(rotation.x * Math.PI / 180);
    ctx.translate(-width/2, -height/2);

    // Draw constellation lines first (behind stars)
    if (overlays.constellations) {
      drawConstellations(ctx, width, height);
    }

    // Draw stars
    drawStars(ctx, width, height);

    // Draw planets
    drawPlanets(ctx, width, height);

    // Draw satellites if enabled
    if (overlays.satellites) {
      // Satellites would be drawn here
    }

    ctx.restore();
  };

  const drawMilkyWay = (ctx, width, height) => {
    // Create a subtle Milky Way band across the sky
    ctx.save();
    ctx.globalAlpha = 0.15;
    
    const milkyWayGradient = ctx.createLinearGradient(0, height * 0.3, width, height * 0.7);
    milkyWayGradient.addColorStop(0, 'transparent');
    milkyWayGradient.addColorStop(0.3, '#2a2a3a');
    milkyWayGradient.addColorStop(0.5, '#3a3a4a');
    milkyWayGradient.addColorStop(0.7, '#2a2a3a');
    milkyWayGradient.addColorStop(1, 'transparent');
    
    ctx.fillStyle = milkyWayGradient;
    ctx.fillRect(0, height * 0.3, width, height * 0.4);
    ctx.restore();
  };

  const drawStars = (ctx, width, height) => {
    // Sort stars by magnitude (draw dimmer stars first)
    const sortedStars = [...stars].sort((a, b) => b.magnitude - a.magnitude);
    
    sortedStars.forEach(star => {
      if (!star.visible) return;

      const { x, y } = convertToScreenCoords(star.azimuth, star.altitude, width, height);
      
      if (x < 0 || x > width || y < 0 || y > height) return;

      // Realistic star size based on magnitude
      const magnitude = star.magnitude;
      let size;
      if (magnitude < 0) size = 4; // Very bright stars
      else if (magnitude < 1) size = 3;
      else if (magnitude < 2) size = 2.5;
      else if (magnitude < 3) size = 2;
      else if (magnitude < 4) size = 1.5;
      else size = 1;
      
      // Star color based on spectral class with more realistic colors
      const color = getRealisticStarColor(star.spectralClass);
      
      // Atmospheric scintillation effect for bright stars
      const scintillation = magnitude < 2 ? Math.random() * 0.3 + 0.7 : 1;
      
      // Draw star with realistic glow
      ctx.save();
      
      // Base opacity based on magnitude
      const baseOpacity = Math.max(0.4, Math.min(1, (6 - magnitude) / 6));
      ctx.globalAlpha = baseOpacity * scintillation;
      
      // Diffraction spikes for very bright stars
      if (magnitude < 1.5) {
        drawDiffractionSpikes(ctx, x, y, size, color);
      }
      
      // Outer glow (atmospheric effect)
      const glowSize = size * (magnitude < 2 ? 4 : 3);
      const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, glowSize);
      glowGradient.addColorStop(0, color);
      glowGradient.addColorStop(0.3, color + '80'); // Semi-transparent
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(x - glowSize, y - glowSize, glowSize * 2, glowSize * 2);
      
      // Star core with slight blur for realism
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 0.5;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
      ctx.shadowBlur = 0;
      
      // Star name label for bright stars
      if (overlays.starLabels && star.magnitude < 2.0 && star.name) {
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px Arial';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeText(star.name, x + size + 5, y - 5);
        ctx.fillText(star.name, x + size + 5, y - 5);
      }
      
      ctx.restore();
    });
  };

  const drawDiffractionSpikes = (ctx, x, y, size, color) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.5;
    ctx.globalAlpha = 0.6;
    
    const spikeLength = size * 8;
    
    // Vertical spike
    ctx.beginPath();
    ctx.moveTo(x, y - spikeLength);
    ctx.lineTo(x, y + spikeLength);
    ctx.stroke();
    
    // Horizontal spike
    ctx.beginPath();
    ctx.moveTo(x - spikeLength, y);
    ctx.lineTo(x + spikeLength, y);
    ctx.stroke();
    
    ctx.restore();
  };

  const drawPlanets = (ctx, width, height) => {
    planets.forEach(planet => {
      if (!planet.visible) return;

      const { x, y } = convertToScreenCoords(planet.azimuth, planet.altitude, width, height);
      
      if (x < 0 || x > width || y < 0 || y > height) return;

      // Realistic planet size based on magnitude and actual size
      let size = Math.max(2, 6 - planet.magnitude);
      if (planet.name === 'Jupiter') size *= 1.2;
      if (planet.name === 'Venus') size *= 1.1;
      
      ctx.save();
      
      // Planet-specific realistic colors and effects
      const planetColor = getPlanetColor(planet.name);
      
      // Draw planet with atmospheric glow
      const glowSize = size * 3;
      const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, glowSize);
      glowGradient.addColorStop(0, planetColor);
      glowGradient.addColorStop(0.4, planetColor + '60');
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(x - glowSize, y - glowSize, glowSize * 2, glowSize * 2);
      
      // Planet disc with subtle shading
      const planetGradient = ctx.createRadialGradient(x - size/3, y - size/3, 0, x, y, size);
      planetGradient.addColorStop(0, lightenColor(planetColor, 20));
      planetGradient.addColorStop(1, planetColor);
      ctx.fillStyle = planetGradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
      
      // Add subtle shadow for 3D effect
      ctx.fillStyle = darkenColor(planetColor, 30);
      ctx.beginPath();
      ctx.arc(x + size/4, y + size/4, size * 0.8, 0, 2 * Math.PI);
      ctx.globalCompositeOperation = 'multiply';
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      
      // Special effects for specific planets
      if (planet.name === 'Saturn') {
        drawSaturnRings(ctx, x, y, size);
      }
      
      // Planet label with better styling
      if (overlays.planetLabels) {
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Arial';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeText(planet.name, x + size + 8, y + 4);
        ctx.fillText(planet.name, x + size + 8, y + 4);
      }
      
      ctx.restore();
    });
  };

  const getPlanetColor = (planetName) => {
    const colors = {
      'Mercury': '#8c7853',
      'Venus': '#ffc649',
      'Mars': '#cd5c5c',
      'Jupiter': '#d2691e',
      'Saturn': '#fab76e',
      'Uranus': '#4fd0e3',
      'Neptune': '#4169e1'
    };
    return colors[planetName] || '#ffd700';
  };

  const lightenColor = (color, percent) => {
    const num = parseInt(color.replace("#",""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  };

  const darkenColor = (color, percent) => {
    const num = parseInt(color.replace("#",""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R > 255 ? 255 : R < 0 ? 0 : R) * 0x10000 +
      (G > 255 ? 255 : G < 0 ? 0 : G) * 0x100 +
      (B > 255 ? 255 : B < 0 ? 0 : B)).toString(16).slice(1);
  };

  const drawSaturnRings = (ctx, x, y, size) => {
    ctx.save();
    ctx.strokeStyle = '#fab76e';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.6;
    
    // Draw rings as ellipses
    ctx.beginPath();
    ctx.ellipse(x, y, size * 1.8, size * 0.3, 0, 0, 2 * Math.PI);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.ellipse(x, y, size * 2.2, size * 0.4, 0, 0, 2 * Math.PI);
    ctx.stroke();
    
    ctx.restore();
  };

  const drawConstellations = (ctx, width, height) => {
    constellations.forEach(constellation => {
      if (!constellation.connections) return;

      ctx.save();
      ctx.strokeStyle = '#4a90e2';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.6;

      constellation.connections.forEach(([starId1, starId2]) => {
        const star1 = stars.find(s => s.id === starId1);
        const star2 = stars.find(s => s.id === starId2);

        if (star1 && star2 && star1.visible && star2.visible) {
          const pos1 = convertToScreenCoords(star1.azimuth, star1.altitude, width, height);
          const pos2 = convertToScreenCoords(star2.azimuth, star2.altitude, width, height);

          ctx.beginPath();
          ctx.moveTo(pos1.x, pos1.y);
          ctx.lineTo(pos2.x, pos2.y);
          ctx.stroke();
        }
      });

      ctx.restore();
    });
  };

  const convertToScreenCoords = (azimuth, altitude, width, height) => {
    // Convert azimuth/altitude to screen coordinates
    // This is a simplified projection - in reality you'd use proper spherical projection
    const azRad = (azimuth - 180) * Math.PI / 180; // Adjust for screen orientation
    const altRad = altitude * Math.PI / 180;
    
    // Simple stereographic projection
    const r = (90 - altitude) * Math.min(width, height) / 180;
    const x = width/2 + r * Math.sin(azRad);
    const y = height/2 + r * Math.cos(azRad);
    
    return { x, y };
  };

  const getRealisticStarColor = (spectralClass) => {
    if (!spectralClass) return '#ffffff';
    
    const type = spectralClass.charAt(0);
    const subclass = parseInt(spectralClass.charAt(1)) || 5;
    
    switch (type) {
      case 'O': 
        return subclass < 5 ? '#9bb0ff' : '#aabfff'; // Blue-white to blue
      case 'B': 
        return subclass < 5 ? '#aabfff' : '#cad7ff'; // Blue-white
      case 'A': 
        return subclass < 5 ? '#cad7ff' : '#f8f7ff'; // White to blue-white
      case 'F': 
        return subclass < 5 ? '#f8f7ff' : '#fff4ea'; // White to yellow-white
      case 'G': 
        return subclass < 5 ? '#fff4ea' : '#ffefca'; // Yellow-white to yellow (like our Sun)
      case 'K': 
        return subclass < 5 ? '#ffd2a1' : '#ffb56c'; // Orange
      case 'M': 
        return subclass < 5 ? '#ffad51' : '#ff8c42'; // Red-orange to red
      default: 
        return '#ffffff';
    }
  };

  const getStarColor = (spectralClass) => {
    return getRealisticStarColor(spectralClass);
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastMousePos.x;
    const deltaY = e.clientY - lastMousePos.y;

    setRotation(prev => ({
      x: prev.x + deltaX * 0.5,
      y: prev.y + deltaY * 0.5
    }));

    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClick = (e) => {
    if (isDragging) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Find clicked object
    const clickedObject = findObjectAtPosition(x, y);
    if (clickedObject) {
      setSelectedObject(clickedObject);
    }
  };

  const findObjectAtPosition = (x, y) => {
    const threshold = 20; // Click detection radius

    // Check stars
    for (const star of stars) {
      if (!star.visible) continue;
      const pos = convertToScreenCoords(star.azimuth, star.altitude, 
        canvasRef.current.width, canvasRef.current.height);
      const distance = Math.sqrt((x - pos.x) ** 2 + (y - pos.y) ** 2);
      if (distance < threshold) {
        return { ...star, type: 'star' };
      }
    }

    // Check planets
    for (const planet of planets) {
      if (!planet.visible) continue;
      const pos = convertToScreenCoords(planet.azimuth, planet.altitude,
        canvasRef.current.width, canvasRef.current.height);
      const distance = Math.sqrt((x - pos.x) ** 2 + (y - pos.y) ** 2);
      if (distance < threshold) {
        return { ...planet, type: 'planet' };
      }
    }

    return null;
  };

  return (
    <canvas
      ref={canvasRef}
      width={window.innerWidth}
      height={window.innerHeight}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleClick}
    />
  );
};

export default SkyMap;
