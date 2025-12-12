import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Welcome message
console.log('%c🌌 Interactive Sky Map', 'font-size: 20px; font-weight: bold; color: #00d4ff;');
console.log('%c✨ Running in offline mode with local astronomical data', 'color: #4fc3f7;');
console.log('%cℹ️  Note: You may see failed network requests in the Network tab - this is normal!', 'color: #888;');
console.log('%c   The app works perfectly offline with local star data and calculations.', 'color: #888;');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
