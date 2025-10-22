// Script to generate enhanced star catalog from Hipparcos data
// This is a placeholder that demonstrates the structure
// In production, you would parse actual HIP/Tycho data files

const fs = require('fs');
const path = require('path');

// Enhanced star catalog with more stars (magnitude < 6.5 for naked eye visibility)
// This is a subset - in production, load from HIP catalog CSV
const enhancedStarCatalog = [
  // Brightest stars (magnitude < 1.5)
  { id: 'HIP32349', name: 'Sirius', ra: 6.7525, dec: -16.7161, magnitude: -1.46, spectralClass: 'A1V', constellation: 'Canis Major', distance: 8.6 },
  { id: 'HIP30438', name: 'Canopus', ra: 6.3992, dec: -52.6956, magnitude: -0.74, spectralClass: 'A9II', constellation: 'Carina', distance: 310 },
  { id: 'HIP69673', name: 'Arcturus', ra: 14.2610, dec: 19.1824, magnitude: -0.05, spectralClass: 'K1.5III', constellation: 'Boötes', distance: 37 },
  { id: 'HIP91262', name: 'Vega', ra: 18.6156, dec: 38.7837, magnitude: 0.03, spectralClass: 'A0V', constellation: 'Lyra', distance: 25 },
  { id: 'HIP24608', name: 'Capella', ra: 5.2781, dec: 45.9980, magnitude: 0.08, spectralClass: 'G5III', constellation: 'Auriga', distance: 43 },
  { id: 'HIP24436', name: 'Rigel', ra: 5.2423, dec: -8.2017, magnitude: 0.13, spectralClass: 'B8Ia', constellation: 'Orion', distance: 860 },
  { id: 'HIP37279', name: 'Procyon', ra: 7.6550, dec: 5.2250, magnitude: 0.34, spectralClass: 'F5IV', constellation: 'Canis Minor', distance: 11.5 },
  { id: 'HIP27989', name: 'Betelgeuse', ra: 5.9195, dec: 7.4070, magnitude: 0.50, spectralClass: 'M1Ia', constellation: 'Orion', distance: 640 },
  { id: 'HIP7588', name: 'Achernar', ra: 1.6285, dec: -57.2367, magnitude: 0.46, spectralClass: 'B6Vep', constellation: 'Eridanus', distance: 139 },
  { id: 'HIP68702', name: 'Hadar', ra: 14.0637, dec: -60.3730, magnitude: 0.61, spectralClass: 'B1III', constellation: 'Centaurus', distance: 390 },
  { id: 'HIP49669', name: 'Regulus', ra: 10.1395, dec: 11.9672, magnitude: 1.35, spectralClass: 'B8IVn', constellation: 'Leo', distance: 79 },
  { id: 'HIP97649', name: 'Altair', ra: 19.8464, dec: 8.8683, magnitude: 0.77, spectralClass: 'A7V', constellation: 'Aquila', distance: 17 },
  { id: 'HIP21421', name: 'Aldebaran', ra: 4.5987, dec: 16.5093, magnitude: 0.85, spectralClass: 'K5III', constellation: 'Taurus', distance: 65 },
  { id: 'HIP113368', name: 'Fomalhaut', ra: 22.9608, dec: -29.6222, magnitude: 1.16, spectralClass: 'A3V', constellation: 'Piscis Austrinus', distance: 25 },
  { id: 'HIP80763', name: 'Antares', ra: 16.4901, dec: -26.4319, magnitude: 1.09, spectralClass: 'M1.5Iab', constellation: 'Scorpius', distance: 550 },
  { id: 'HIP37826', name: 'Pollux', ra: 7.7553, dec: 28.0262, magnitude: 1.14, spectralClass: 'K0III', constellation: 'Gemini', distance: 34 },
  { id: 'HIP65474', name: 'Spica', ra: 13.4199, dec: -11.1613, magnitude: 0.97, spectralClass: 'B1III', constellation: 'Virgo', distance: 250 },
  { id: 'HIP102098', name: 'Deneb', ra: 20.6906, dec: 45.2803, magnitude: 1.25, spectralClass: 'A2Ia', constellation: 'Cygnus', distance: 2600 },
  
  // Ursa Major (Big Dipper)
  { id: 'HIP54061', name: 'Dubhe', ra: 11.0621, dec: 61.7511, magnitude: 1.79, spectralClass: 'K0III', constellation: 'Ursa Major', distance: 123 },
  { id: 'HIP53910', name: 'Merak', ra: 11.0307, dec: 56.3824, magnitude: 2.37, spectralClass: 'A1V', constellation: 'Ursa Major', distance: 79 },
  { id: 'HIP58001', name: 'Phecda', ra: 11.8972, dec: 53.6948, magnitude: 2.44, spectralClass: 'A0V', constellation: 'Ursa Major', distance: 84 },
  { id: 'HIP59774', name: 'Megrez', ra: 12.2574, dec: 57.0326, magnitude: 3.31, spectralClass: 'A3V', constellation: 'Ursa Major', distance: 81 },
  { id: 'HIP62956', name: 'Alioth', ra: 12.9004, dec: 55.9598, magnitude: 1.77, spectralClass: 'A1III', constellation: 'Ursa Major', distance: 81 },
  { id: 'HIP65378', name: 'Mizar', ra: 13.3988, dec: 54.9254, magnitude: 2.27, spectralClass: 'A2V', constellation: 'Ursa Major', distance: 78 },
  { id: 'HIP67301', name: 'Alkaid', ra: 13.7923, dec: 49.3133, magnitude: 1.86, spectralClass: 'B3V', constellation: 'Ursa Major', distance: 104 },
  
  // Orion constellation
  { id: 'HIP25336', name: 'Bellatrix', ra: 5.4186, dec: 6.3497, magnitude: 1.64, spectralClass: 'B2III', constellation: 'Orion', distance: 250 },
  { id: 'HIP25930', name: 'Mintaka', ra: 5.5334, dec: -0.2991, magnitude: 2.23, spectralClass: 'O9.5II', constellation: 'Orion', distance: 900 },
  { id: 'HIP26311', name: 'Alnilam', ra: 5.6036, dec: -1.2019, magnitude: 1.70, spectralClass: 'B0Ia', constellation: 'Orion', distance: 2000 },
  { id: 'HIP26727', name: 'Alnitak', ra: 5.6794, dec: -1.9426, magnitude: 1.77, spectralClass: 'O9.7Ib', constellation: 'Orion', distance: 800 },
  { id: 'HIP27366', name: 'Saiph', ra: 5.7959, dec: -9.6697, magnitude: 2.09, spectralClass: 'B0.5Ia', constellation: 'Orion', distance: 720 },
  
  // Cassiopeia
  { id: 'HIP3179', name: 'Schedar', ra: 0.6751, dec: 56.5373, magnitude: 2.23, spectralClass: 'K0IIIa', constellation: 'Cassiopeia', distance: 228 },
  { id: 'HIP746', name: 'Caph', ra: 0.1530, dec: 59.1498, magnitude: 2.27, spectralClass: 'F2III', constellation: 'Cassiopeia', distance: 54 },
  { id: 'HIP4427', name: 'Gamma Cas', ra: 0.9453, dec: 60.7167, magnitude: 2.47, spectralClass: 'B0.5IVe', constellation: 'Cassiopeia', distance: 550 },
  { id: 'HIP6686', name: 'Ruchbah', ra: 1.4302, dec: 60.2353, magnitude: 2.68, spectralClass: 'A5V', constellation: 'Cassiopeia', distance: 99 },
  { id: 'HIP8886', name: 'Segin', ra: 1.9058, dec: 63.6701, magnitude: 3.38, spectralClass: 'B3IV', constellation: 'Cassiopeia', distance: 442 },
  
  // Leo
  { id: 'HIP57632', name: 'Denebola', ra: 11.8177, dec: 14.5719, magnitude: 2.14, spectralClass: 'A3V', constellation: 'Leo', distance: 36 },
  { id: 'HIP50583', name: 'Algieba', ra: 10.3328, dec: 19.8415, magnitude: 2.28, spectralClass: 'K1III', constellation: 'Leo', distance: 130 },
  
  // Cygnus
  { id: 'HIP100453', name: 'Sadr', ra: 20.3703, dec: 40.2567, magnitude: 2.20, spectralClass: 'F8Ib', constellation: 'Cygnus', distance: 1800 },
  { id: 'HIP102488', name: 'Gienah', ra: 20.7706, dec: 33.9703, magnitude: 2.46, spectralClass: 'K3II', constellation: 'Cygnus', distance: 72 },
  
  // Polaris (North Star)
  { id: 'HIP11767', name: 'Polaris', ra: 2.5302, dec: 89.2641, magnitude: 1.98, spectralClass: 'F7Ib', constellation: 'Ursa Minor', distance: 433 },
  
  // Southern Cross
  { id: 'HIP60718', name: 'Acrux', ra: 12.4433, dec: -63.0990, magnitude: 0.77, spectralClass: 'B0.5IV', constellation: 'Crux', distance: 320 },
  { id: 'HIP61084', name: 'Gacrux', ra: 12.5194, dec: -57.1131, magnitude: 1.63, spectralClass: 'M3.5III', constellation: 'Crux', distance: 88 },
  { id: 'HIP62434', name: 'Mimosa', ra: 12.7953, dec: -59.6889, magnitude: 1.25, spectralClass: 'B0.5III', constellation: 'Crux', distance: 280 },
  
  // Additional bright stars
  { id: 'HIP36850', name: 'Castor', ra: 7.5767, dec: 31.8883, magnitude: 1.57, spectralClass: 'A1V', constellation: 'Gemini', distance: 51 },
  { id: 'HIP86032', name: 'Shaula', ra: 17.5603, dec: -37.1038, magnitude: 1.63, spectralClass: 'B2IV', constellation: 'Scorpius', distance: 570 },
  { id: 'HIP25428', name: 'Elnath', ra: 5.4381, dec: 28.6075, magnitude: 1.68, spectralClass: 'B7III', constellation: 'Taurus', distance: 131 },
  { id: 'HIP45238', name: 'Miaplacidus', ra: 9.2200, dec: -69.7172, magnitude: 1.68, spectralClass: 'A1III', constellation: 'Carina', distance: 111 },
  { id: 'HIP109268', name: 'Alnair', ra: 22.1372, dec: -46.9610, magnitude: 1.74, spectralClass: 'B7IV', constellation: 'Grus', distance: 101 },
  { id: 'HIP31681', name: 'Alhena', ra: 6.6281, dec: 16.3993, magnitude: 1.93, spectralClass: 'A0IV', constellation: 'Gemini', distance: 109 },
  { id: 'HIP86670', name: 'Rasalhague', ra: 17.5822, dec: 12.5600, magnitude: 2.08, spectralClass: 'A5III', constellation: 'Ophiuchus', distance: 47 },
  { id: 'HIP72607', name: 'Kochab', ra: 14.8451, dec: 74.1554, magnitude: 2.08, spectralClass: 'K4III', constellation: 'Ursa Minor', distance: 131 },
  { id: 'HIP100751', name: 'Peacock', ra: 20.4274, dec: -56.7350, magnitude: 1.94, spectralClass: 'B2IV', constellation: 'Pavo', distance: 180 },
  { id: 'HIP46390', name: 'Alphard', ra: 9.4597, dec: -8.6586, magnitude: 1.98, spectralClass: 'K3II', constellation: 'Hydra', distance: 177 },
  { id: 'HIP15863', name: 'Mirfak', ra: 3.4054, dec: 49.8612, magnitude: 1.79, spectralClass: 'F5Ib', constellation: 'Perseus', distance: 590 },
  { id: 'HIP14576', name: 'Algol', ra: 3.1364, dec: 40.9553, magnitude: 2.12, spectralClass: 'B8V', constellation: 'Perseus', distance: 93 }
];

// Generate the catalog file
const generateCatalog = () => {
  const outputPath = path.join(__dirname, 'starCatalog.json');
  
  const catalog = {
    version: '1.0',
    source: 'Hipparcos',
    count: enhancedStarCatalog.length,
    magnitudeLimit: 6.5,
    stars: enhancedStarCatalog
  };
  
  fs.writeFileSync(outputPath, JSON.stringify(catalog, null, 2));
  console.log(`Generated star catalog with ${catalog.count} stars at ${outputPath}`);
};

// Run if called directly
if (require.main === module) {
  generateCatalog();
}

module.exports = { generateCatalog, enhancedStarCatalog };
