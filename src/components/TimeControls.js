import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, FastForward, Rewind } from 'lucide-react';
import { useSkyData } from '../contexts/SkyDataContext';

const TimeControls = () => {
  const { currentTime, setCurrentTime } = useSkyData();
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [isVisible, setIsVisible] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => new Date(prev.getTime() + speed * 60000)); // Add minutes
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed, setCurrentTime]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(new Date());
  };

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed);
  };

  const handleTimeJump = (milliseconds) => {
    setCurrentTime(prev => new Date(prev.getTime() + milliseconds));
  };

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-6 right-6 bg-slate-800/90 backdrop-blur-lg text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-all shadow-xl border border-cyan-500/30"
      >
        ⏱️ Time Controls
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 bg-slate-900/95 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-cyan-500/30 min-w-[320px]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-cyan-300 font-bold text-lg">Time Controls</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Current Time Display */}
      <div className="mb-6 p-3 bg-slate-800/50 rounded-lg">
        <div className="text-xs text-gray-400 mb-1">Current Time</div>
        <div className="text-white font-mono text-sm">
          {currentTime?.toLocaleString('en-US', {
            dateStyle: 'medium',
            timeStyle: 'short'
          }) || 'Now'}
        </div>
      </div>

      {/* Play Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => handleSpeedChange(speed > 1 ? speed / 2 : speed)}
          disabled={speed <= 1}
          className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-all"
          title="Slower"
        >
          <Rewind className="w-5 h-5 mx-auto" />
        </button>
        <button
          onClick={handlePlayPause}
          className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white p-3 rounded-lg transition-all"
        >
          {isPlaying ? <Pause className="w-5 h-5 mx-auto" /> : <Play className="w-5 h-5 mx-auto" />}
        </button>
        <button
          onClick={() => handleSpeedChange(speed < 64 ? speed * 2 : speed)}
          disabled={speed >= 64}
          className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-all"
          title="Faster"
        >
          <FastForward className="w-5 h-5 mx-auto" />
        </button>
        <button
          onClick={handleReset}
          className="flex-1 bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-lg transition-all"
          title="Reset to Now"
        >
          <RotateCcw className="w-5 h-5 mx-auto" />
        </button>
      </div>

      {/* Speed Display */}
      <div className="text-center mb-4">
        <div className="text-xs text-gray-400">Speed</div>
        <div className="text-cyan-300 font-bold">{speed}x {isPlaying && '▶'}</div>
      </div>

      {/* Quick Time Jumps */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => handleTimeJump(-3600000)}
          className="bg-slate-800/50 hover:bg-slate-700/50 text-white text-xs py-2 rounded transition-all"
        >
          -1 Hour
        </button>
        <button
          onClick={() => handleTimeJump(-86400000)}
          className="bg-slate-800/50 hover:bg-slate-700/50 text-white text-xs py-2 rounded transition-all"
        >
          -1 Day
        </button>
        <button
          onClick={() => handleTimeJump(86400000)}
          className="bg-slate-800/50 hover:bg-slate-700/50 text-white text-xs py-2 rounded transition-all"
        >
          +1 Day
        </button>
      </div>
    </div>
  );
};

export default TimeControls;
