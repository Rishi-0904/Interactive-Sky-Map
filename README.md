# Interactive SkyMap 

A dynamic, real-time planetarium that transforms any browser into an immersive stargazing experience. Explore the night sky, identify celestial objects, and learn about constellations with this interactive web application.

![Interactive SkyMap](https://img.shields.io/badge/Status-Complete-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.3.0-blue)

## Features

### Basic Features
- **Real-time Sky View**: Dynamic star map based on your location and current time
- **Star & Planet Identification**: Click any celestial object for detailed information
- **Constellation Outlines**: Toggle constellation lines and learn their mythology
- **Night Mode**: Red-tinted interface to preserve night vision
- **Responsive Navigation**: Drag to rotate, scroll to zoom, intuitive touch controls

### Intermediate Features
- **Object Search**: Find stars, planets, and constellations by name
- **Satellite Tracking**: Track ISS and other satellites in real-time
- **Historical Sky Simulation**: Travel through time to see past and future skies
- **Event Alerts**: Get notified about eclipses, meteor showers, and satellite passes
- **Educational Content**: Rich mythology and scientific data for celestial objects

### Advanced Features
- **Time Controls**: Animate sky movement with variable speed controls
- **Multiple Overlays**: Ecliptic lines, deep-sky objects, coordinate grids
- **Sharing & Export**: Share views with friends or export printable star charts
- **Location Services**: GPS integration with manual coordinate input
- **Personalized Experience**: Customizable display options and bookmarks

## Tech Stack

- **Frontend**: React 18 with modern hooks and context API
- **Styling**: Tailwind CSS for responsive, beautiful UI
- **Icons**: Lucide React for consistent iconography
- **Animations**: Framer Motion for smooth transitions
- **APIs**: NASA Open APIs for celestial data
- **Calculations**: Custom astronomical computation engine

## Quick Start

### Prerequisites
- Node.js 16+ and npm
- Modern web browser with JavaScript enabled
- Internet connection for celestial data

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/interactive-sky-map.git
   cd interactive-sky-map
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` and allow location access for the best experience.

### Building for Production

```bash
npm run build
```

The optimized build will be created in the `build/` directory.

## How to Use

### Getting Started
1. **Set Your Location**: Allow GPS access or manually enter coordinates
2. **Explore the Sky**: Drag to rotate the view, scroll to zoom in/out
3. **Identify Objects**: Click on stars, planets, or constellations for details
4. **Use Controls**: Access search, time controls, and display options from the control panel

### Key Controls
- **Search**: Find any celestial object by name
- **Time Controls**: Travel through time to see different sky views
- **Overlays**: Toggle constellation lines, planet labels, and more
- **Night Mode**: Switch between normal and night vision modes
- **Satellites**: Track ISS and other satellites
- **Share**: Share your current view or export as image

### Pro Tips
- Use night mode when stargazing to preserve your vision
- Try the time controls to see how the sky changes throughout the night
- Search for "ISS" to track the International Space Station
- Export star charts for offline reference during observations

## API Integration

### NASA APIs
- **Astronomy Picture of the Day**: Featured content
- **Near Earth Object Web Service**: Asteroid and comet data
- **Exoplanet Archive**: Extrasolar planet information

### Weather Integration
- **OpenWeatherMap**: Local weather conditions for stargazing
- **Cloud cover data**: Visibility predictions

### Satellite Data
- **N2YO API**: Real-time satellite tracking
- **TLE data**: Orbital elements for precise calculations

## Customization

### Display Options
- Toggle constellation lines and labels
- Adjust star magnitude limits
- Show/hide coordinate grids
- Customize color schemes

### Time & Location
- Set custom observation times
- Save favorite locations
- Configure timezone preferences

## Mobile Support

Interactive SkyMap is fully responsive and optimized for mobile devices:
- Touch gestures for navigation
- Responsive UI that adapts to screen size
- GPS integration for automatic location detection
- Optimized performance for mobile browsers

## Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow React best practices and hooks patterns
- Use Tailwind CSS for styling consistency
- Write descriptive commit messages
- Test on multiple browsers and devices
- Update documentation for new features

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **NASA** for providing free astronomical APIs and data
- **Hipparcos Catalog** for star position data
- **IAU** for official constellation boundaries and names
- **Open Source Community** for the amazing tools and libraries

## Bug Reports & Feature Requests

Found a bug or have a feature idea? Please open an issue on GitHub:
- Use the bug report template for bugs
- Use the feature request template for new ideas
- Include screenshots and detailed descriptions

## Support

- **Documentation**: Check this README and inline help
- **Issues**: GitHub Issues for bug reports
- **Discussions**: GitHub Discussions for questions and ideas

---

**Made with for astronomy enthusiasts and curious minds everywhere**

*"Look up at the stars and not down at your feet. Try to make sense of what you see, and wonder about what makes the universe exist."* - Stephen Hawking
