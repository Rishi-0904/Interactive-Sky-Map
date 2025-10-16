// Simplified star catalog with brightest stars
export const starCatalog = [
  // Brightest stars in the sky
  { id: 1, name: 'Sirius', ra: 6.752, dec: -16.716, magnitude: -1.46, spectralClass: 'A1V', constellation: 'Canis Major' },
  { id: 2, name: 'Canopus', ra: 6.399, dec: -52.696, magnitude: -0.74, spectralClass: 'A9II', constellation: 'Carina' },
  { id: 3, name: 'Arcturus', ra: 14.261, dec: 19.182, magnitude: -0.05, spectralClass: 'K1.5III', constellation: 'Boötes' },
  { id: 4, name: 'Vega', ra: 18.615, dec: 38.784, magnitude: 0.03, spectralClass: 'A0V', constellation: 'Lyra' },
  { id: 5, name: 'Capella', ra: 5.278, dec: 45.998, magnitude: 0.08, spectralClass: 'G5III', constellation: 'Auriga' },
  { id: 6, name: 'Rigel', ra: 5.242, dec: -8.202, magnitude: 0.13, spectralClass: 'B8Ia', constellation: 'Orion' },
  { id: 7, name: 'Procyon', ra: 7.655, dec: 5.225, magnitude: 0.34, spectralClass: 'F5IV', constellation: 'Canis Minor' },
  { id: 8, name: 'Betelgeuse', ra: 5.919, dec: 7.407, magnitude: 0.50, spectralClass: 'M1Ia', constellation: 'Orion' },
  { id: 9, name: 'Achernar', ra: 1.629, dec: -57.237, magnitude: 0.46, spectralClass: 'B6Vep', constellation: 'Eridanus' },
  { id: 10, name: 'Hadar', ra: 14.063, dec: -60.373, magnitude: 0.61, spectralClass: 'B1III', constellation: 'Centaurus' },
  
  // Ursa Major (Big Dipper)
  { id: 11, name: 'Dubhe', ra: 11.062, dec: 61.751, magnitude: 1.79, spectralClass: 'K0III', constellation: 'Ursa Major' },
  { id: 12, name: 'Merak', ra: 11.031, dec: 56.382, magnitude: 2.37, spectralClass: 'A1V', constellation: 'Ursa Major' },
  { id: 13, name: 'Phecda', ra: 11.897, dec: 53.695, magnitude: 2.44, spectralClass: 'A0V', constellation: 'Ursa Major' },
  { id: 14, name: 'Megrez', ra: 12.257, dec: 57.033, magnitude: 3.31, spectralClass: 'A3V', constellation: 'Ursa Major' },
  { id: 15, name: 'Alioth', ra: 12.900, dec: 55.960, magnitude: 1.77, spectralClass: 'A1III', constellation: 'Ursa Major' },
  { id: 16, name: 'Mizar', ra: 13.421, dec: 54.925, magnitude: 2.27, spectralClass: 'A2V', constellation: 'Ursa Major' },
  { id: 17, name: 'Alkaid', ra: 13.792, dec: 49.313, magnitude: 1.86, spectralClass: 'B3V', constellation: 'Ursa Major' },
  
  // Orion constellation
  { id: 18, name: 'Bellatrix', ra: 5.418, dec: 6.350, magnitude: 1.64, spectralClass: 'B2III', constellation: 'Orion' },
  { id: 19, name: 'Mintaka', ra: 5.533, dec: -0.299, magnitude: 2.23, spectralClass: 'O9.5II', constellation: 'Orion' },
  { id: 20, name: 'Alnilam', ra: 5.603, dec: -1.202, magnitude: 1.70, spectralClass: 'B0Ia', constellation: 'Orion' },
  { id: 21, name: 'Alnitak', ra: 5.679, dec: -1.943, magnitude: 1.77, spectralClass: 'O9.7Ib', constellation: 'Orion' },
  { id: 22, name: 'Saiph', ra: 5.796, dec: -9.670, magnitude: 2.09, spectralClass: 'B0.5Ia', constellation: 'Orion' },
  
  // Cassiopeia
  { id: 23, name: 'Schedar', ra: 0.675, dec: 56.537, magnitude: 2.23, spectralClass: 'K0IIIa', constellation: 'Cassiopeia' },
  { id: 24, name: 'Caph', ra: 0.153, dec: 59.150, magnitude: 2.27, spectralClass: 'F2III', constellation: 'Cassiopeia' },
  { id: 25, name: 'Gamma Cas', ra: 0.945, dec: 60.717, magnitude: 2.47, spectralClass: 'B0.5IVe', constellation: 'Cassiopeia' },
  { id: 26, name: 'Ruchbah', ra: 1.430, dec: 60.235, magnitude: 2.68, spectralClass: 'A5V', constellation: 'Cassiopeia' },
  { id: 27, name: 'Segin', ra: 1.906, dec: 63.670, magnitude: 3.38, spectralClass: 'B3IV', constellation: 'Cassiopeia' },
  
  // Leo
  { id: 28, name: 'Regulus', ra: 10.139, dec: 11.967, magnitude: 1.35, spectralClass: 'B8IVn', constellation: 'Leo' },
  { id: 29, name: 'Denebola', ra: 11.818, dec: 14.572, magnitude: 2.14, spectralClass: 'A3V', constellation: 'Leo' },
  { id: 30, name: 'Algieba', ra: 10.333, dec: 19.842, magnitude: 2.28, spectralClass: 'K1III', constellation: 'Leo' },
  
  // Cygnus
  { id: 31, name: 'Deneb', ra: 20.690, dec: 45.280, magnitude: 1.25, spectralClass: 'A2Ia', constellation: 'Cygnus' },
  { id: 32, name: 'Sadr', ra: 20.371, dec: 40.257, magnitude: 2.20, spectralClass: 'F8Ib', constellation: 'Cygnus' },
  { id: 33, name: 'Gienah', ra: 20.771, dec: 33.970, magnitude: 2.46, spectralClass: 'K3II', constellation: 'Cygnus' },
  
  // Polaris (North Star)
  { id: 34, name: 'Polaris', ra: 2.530, dec: 89.264, magnitude: 1.98, spectralClass: 'F7Ib', constellation: 'Ursa Minor' },
  
  // Southern Cross
  { id: 35, name: 'Acrux', ra: 12.443, dec: -63.099, magnitude: 0.77, spectralClass: 'B0.5IV', constellation: 'Crux' },
  { id: 36, name: 'Gacrux', ra: 12.519, dec: -57.113, magnitude: 1.63, spectralClass: 'M3.5III', constellation: 'Crux' },
  { id: 37, name: 'Mimosa', ra: 12.795, dec: -59.689, magnitude: 1.25, spectralClass: 'B0.5III', constellation: 'Crux' },
  
  // Additional bright stars for better sky coverage
  { id: 38, name: 'Spica', ra: 13.420, dec: -11.161, magnitude: 0.97, spectralClass: 'B1III', constellation: 'Virgo' },
  { id: 39, name: 'Antares', ra: 16.490, dec: -26.432, magnitude: 1.09, spectralClass: 'M1.5Iab', constellation: 'Scorpius' },
  { id: 40, name: 'Pollux', ra: 7.755, dec: 28.026, magnitude: 1.14, spectralClass: 'K0III', constellation: 'Gemini' },
  { id: 41, name: 'Fomalhaut', ra: 22.961, dec: -29.622, magnitude: 1.16, spectralClass: 'A3V', constellation: 'Piscis Austrinus' },
  { id: 42, name: 'Aldebaran', ra: 4.599, dec: 16.509, magnitude: 0.85, spectralClass: 'K5III', constellation: 'Taurus' },
  { id: 43, name: 'Altair', ra: 19.846, dec: 8.868, magnitude: 0.77, spectralClass: 'A7V', constellation: 'Aquila' },
  
  // Add more stars for realistic sky view (limiting to magnitude 4.0 and brighter)
  { id: 44, name: 'Castor', ra: 7.576, dec: 31.888, magnitude: 1.57, spectralClass: 'A1V', constellation: 'Gemini' },
  { id: 45, name: 'Shaula', ra: 17.560, dec: -37.104, magnitude: 1.63, spectralClass: 'B2IV', constellation: 'Scorpius' },
  { id: 46, name: 'Bellatrix', ra: 5.418, dec: 6.350, magnitude: 1.64, spectralClass: 'B2III', constellation: 'Orion' },
  { id: 47, name: 'Elnath', ra: 5.438, dec: 28.608, magnitude: 1.68, spectralClass: 'B7III', constellation: 'Taurus' },
  { id: 48, name: 'Miaplacidus', ra: 9.220, dec: -69.717, magnitude: 1.68, spectralClass: 'A1III', constellation: 'Carina' },
  { id: 49, name: 'Alnilam', ra: 5.603, dec: -1.202, magnitude: 1.70, spectralClass: 'B0Ia', constellation: 'Orion' },
  { id: 50, name: 'Alnair', ra: 22.137, dec: -46.961, magnitude: 1.74, spectralClass: 'B7IV', constellation: 'Grus' }
];
