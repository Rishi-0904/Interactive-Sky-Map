import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  X, 
  Play, 
  Pause, 
  RotateCcw, 
  FastForward, 
  Rewind,
  Calendar,
  Sunrise,
  Sunset
} from 'lucide-react';
import { useUI } from '../contexts/UIContext';
import { useSkyData } from '../contexts/SkyDataContext';
import { format } from 'date-fns';

const TimeControls = () => {
  const { showTimeControls, togglePanel } = useUI();
  const { currentTime, setCurrentTime, resetTime } = useSkyData();
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [customDate, setCustomDate] = useState('');
  const [customTime, setCustomTime] = useState('');

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = new Date(prev);
          newTime.setMinutes(newTime.getMinutes() + playbackSpeed * 10);
          return newTime;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, setCurrentTime]);

  useEffect(() => {
    if (currentTime) {
      setCustomDate(format(currentTime, 'yyyy-MM-dd'));
      setCustomTime(format(currentTime, 'HH:mm'));
    }
  }, [currentTime]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
  };

  const handleTimeJump = (hours) => {
    const newTime = new Date(currentTime);
    newTime.setHours(newTime.getHours() + hours);
    setCurrentTime(newTime);
  };

  const handleCustomDateTime = () => {
    if (customDate && customTime) {
      const newTime = new Date(`${customDate}T${customTime}`);
      if (!isNaN(newTime.getTime())) {
        setCurrentTime(newTime);
      }
    }
  };

  const handleReset = () => {
    resetTime();
    setIsPlaying(false);
  };

  const speedOptions = [
    { value: 0.1, label: '0.1x' },
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 2, label: '2x' },
    { value: 5, label: '5x' },
    { value: 10, label: '10x' }
  ];

  if (!showTimeControls) return null;

  return (
    <div className="fixed bottom-20 left-4 z-50 w-96">
      <div className="control-panel rounded-lg p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold flex items-center">
            <Clock className="mr-2" size={16} />
            Time Controls
          </h3>
          <button
            onClick={() => togglePanel('time')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Current Time Display */}
        <div className="mb-4 p-3 bg-gray-700 rounded-lg">
          <div className="text-white font-mono text-lg">
            {format(currentTime, 'yyyy-MM-dd HH:mm:ss')}
          </div>
          <div className="text-gray-300 text-sm">
            {format(currentTime, 'EEEE, MMMM do, yyyy')}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="mb-4">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <button
              onClick={() => handleTimeJump(-24)}
              className="p-2 bg-gray-600 hover:bg-gray-500 rounded text-white transition-colors"
              title="Back 1 day"
            >
              <Rewind size={16} />
            </button>
            
            <button
              onClick={() => handleTimeJump(-1)}
              className="p-2 bg-gray-600 hover:bg-gray-500 rounded text-white transition-colors"
              title="Back 1 hour"
            >
              <span className="text-sm">-1h</span>
            </button>

            <button
              onClick={handlePlayPause}
              className={`p-3 rounded text-white transition-colors ${
                isPlaying ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>

            <button
              onClick={() => handleTimeJump(1)}
              className="p-2 bg-gray-600 hover:bg-gray-500 rounded text-white transition-colors"
              title="Forward 1 hour"
            >
              <span className="text-sm">+1h</span>
            </button>

            <button
              onClick={() => handleTimeJump(24)}
              className="p-2 bg-gray-600 hover:bg-gray-500 rounded text-white transition-colors"
              title="Forward 1 day"
            >
              <FastForward size={16} />
            </button>

            <button
              onClick={handleReset}
              className="p-2 bg-blue-600 hover:bg-blue-700 rounded text-white transition-colors"
              title="Reset to now"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Speed Control */}
          <div className="flex items-center justify-center space-x-1">
            <span className="text-gray-300 text-sm mr-2">Speed:</span>
            {speedOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSpeedChange(option.value)}
                className={`px-2 py-1 text-xs rounded transition-colors ${
                  playbackSpeed === option.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Date/Time */}
        <div className="mb-4">
          <h4 className="text-gray-300 text-sm font-medium mb-2 flex items-center">
            <Calendar className="mr-1" size={14} />
            Set Custom Date & Time
          </h4>
          <div className="flex space-x-2 mb-2">
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="flex-1 bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
            />
            <input
              type="time"
              value={customTime}
              onChange={(e) => setCustomTime(e.target.value)}
              className="flex-1 bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>
          <button
            onClick={handleCustomDateTime}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded text-sm transition-colors"
          >
            Set Time
          </button>
        </div>

        {/* Quick Time Jumps */}
        <div className="mb-4">
          <h4 className="text-gray-300 text-sm font-medium mb-2">Quick Jumps</h4>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                const sunset = new Date(currentTime);
                sunset.setHours(18, 0, 0, 0);
                setCurrentTime(sunset);
              }}
              className="flex items-center justify-center space-x-1 bg-orange-600 hover:bg-orange-700 text-white py-2 px-3 rounded text-sm transition-colors"
            >
              <Sunset size={14} />
              <span>Sunset</span>
            </button>
            <button
              onClick={() => {
                const sunrise = new Date(currentTime);
                sunrise.setHours(6, 0, 0, 0);
                setCurrentTime(sunrise);
              }}
              className="flex items-center justify-center space-x-1 bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-3 rounded text-sm transition-colors"
            >
              <Sunrise size={14} />
              <span>Sunrise</span>
            </button>
            <button
              onClick={() => {
                const midnight = new Date(currentTime);
                midnight.setHours(0, 0, 0, 0);
                setCurrentTime(midnight);
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-3 rounded text-sm transition-colors"
            >
              Midnight
            </button>
            <button
              onClick={() => {
                const noon = new Date(currentTime);
                noon.setHours(12, 0, 0, 0);
                setCurrentTime(noon);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded text-sm transition-colors"
            >
              Noon
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="text-gray-400 text-xs">
          <p>💡 Use time controls to simulate past or future skies</p>
          <p>• Play button animates time forward</p>
          <p>• Adjust speed for faster simulation</p>
        </div>
      </div>
    </div>
  );
};

export default TimeControls;
