import React, { useRef, useEffect, useState } from 'react';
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

  useEffect(() => {
    if (canvasRef.current && location) {
      drawSky();
    }
  }, [stars, planets, constellations, overlays, zoom, rotation, location]);

  const drawSky = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;

    // Clear canvas with dark sky background
    const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height)/2);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0a0a0f');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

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

  const drawStars = (ctx, width, height) => {
    stars.forEach(star => {
      if (!star.visible) return;

      const { x, y } = convertToScreenCoords(star.azimuth, star.altitude, width, height);
      
      if (x < 0 || x > width || y < 0 || y > height) return;

      // Star size based on magnitude (brighter = larger)
      const size = Math.max(1, 5 - star.magnitude);
      
      // Star color based on spectral class
      const color = getStarColor(star.spectralClass);
      
      // Draw star with glow effect
      ctx.save();
      ctx.globalAlpha = Math.max(0.3, 1 - star.magnitude / 6);
      
      // Outer glow
      const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
      glowGradient.addColorStop(0, color);
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(x - size * 3, y - size * 3, size * 6, size * 6);
      
      // Star core
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
      
      // Star name label for bright stars
      if (overlays.starLabels && star.magnitude < 2.0 && star.name) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Arial';
        ctx.fillText(star.name, x + size + 5, y - 5);
      }
      
      ctx.restore();
    });
  };

  const drawPlanets = (ctx, width, height) => {
    planets.forEach(planet => {
      if (!planet.visible) return;

      const { x, y } = convertToScreenCoords(planet.azimuth, planet.altitude, width, height);
      
      if (x < 0 || x > width || y < 0 || y > height) return;

      const size = Math.max(3, 8 - planet.magnitude);
      
      // Draw planet
      ctx.save();
      ctx.fillStyle = planet.color || '#ffd700';
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
      
      // Planet glow
      const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
      glowGradient.addColorStop(0, planet.color || '#ffd700');
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(x - size * 2, y - size * 2, size * 4, size * 4);
      
      // Planet label
      if (overlays.planetLabels) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Arial';
        ctx.fillText(planet.name, x + size + 8, y + 5);
      }
      
      ctx.restore();
    });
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

  const getStarColor = (spectralClass) => {
    if (!spectralClass) return '#ffffff';
    
    const type = spectralClass.charAt(0);
    switch (type) {
      case 'O': return '#9bb0ff';
      case 'B': return '#aabfff';
      case 'A': return '#cad7ff';
      case 'F': return '#f8f7ff';
      case 'G': return '#fff4ea';
      case 'K': return '#ffd2a1';
      case 'M': return '#ffad51';
      default: return '#ffffff';
    }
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

  const handleWheel = (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(prev => Math.max(0.5, Math.min(3, prev * zoomFactor)));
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
      onWheel={handleWheel}
      onClick={handleClick}
    />
  );
};

export default SkyMap;
