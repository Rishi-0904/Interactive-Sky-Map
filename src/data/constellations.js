// Constellation data with star connections and mythology
export const constellationData = [
  {
    id: 'ursa-major',
    name: 'Ursa Major',
    commonName: 'Big Dipper',
    stars: [11, 12, 13, 14, 15, 16, 17], // Star IDs from catalog
    connections: [
      [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], // Dipper outline
      [14, 11] // Connect back to form the bowl
    ],
    mythology: 'In Greek mythology, Ursa Major represents Callisto, a nymph who was transformed into a bear by Zeus\'s jealous wife Hera. Zeus placed her in the sky to protect her.',
    description: 'The Great Bear is one of the most recognizable constellations in the northern sky. The Big Dipper asterism within it serves as a pointer to Polaris, the North Star.',
    season: 'visible year-round',
    hemisphere: 'northern'
  },
  {
    id: 'orion',
    name: 'Orion',
    commonName: 'The Hunter',
    stars: [6, 8, 18, 19, 20, 21, 22], // Rigel, Betelgeuse, Bellatrix, Mintaka, Alnilam, Alnitak, Saiph
    connections: [
      [18, 8], [8, 19], [19, 20], [20, 21], // Shoulder to belt
      [18, 22], [22, 6], [6, 21], // Other shoulder to belt
      [19, 22], [20, 6] // Belt to feet
    ],
    mythology: 'Orion was a great hunter in Greek mythology. According to legend, he boasted that he could kill any animal on Earth, which angered the goddess Artemis who sent a scorpion to kill him.',
    description: 'One of the most recognizable constellations, featuring the famous Orion\'s Belt and bright stars Betelgeuse and Rigel. Home to the Orion Nebula.',
    season: 'winter',
    hemisphere: 'both'
  },
  {
    id: 'cassiopeia',
    name: 'Cassiopeia',
    commonName: 'The Queen',
    stars: [23, 24, 25, 26, 27], // Schedar, Caph, Gamma Cas, Ruchbah, Segin
    connections: [
      [24, 23], [23, 25], [25, 26], [26, 27] // W shape
    ],
    mythology: 'Cassiopeia was the vain queen of Aethiopia in Greek mythology. She boasted that she and her daughter Andromeda were more beautiful than the sea nymphs, angering Poseidon.',
    description: 'Easily recognizable by its distinctive W or M shape, Cassiopeia is circumpolar from northern latitudes and serves as a guide to finding other constellations.',
    season: 'visible year-round',
    hemisphere: 'northern'
  },
  {
    id: 'leo',
    name: 'Leo',
    commonName: 'The Lion',
    stars: [28, 29, 30], // Regulus, Denebola, Algieba
    connections: [
      [28, 30], [30, 29] // Simplified lion shape
    ],
    mythology: 'Leo represents the Nemean Lion, a monster with an impenetrable hide that was killed by Hercules as his first labor. Zeus placed the lion in the sky to honor Hercules\' victory.',
    description: 'A zodiacal constellation featuring the bright star Regulus. The constellation resembles a crouching lion and is best visible in spring.',
    season: 'spring',
    hemisphere: 'both'
  },
  {
    id: 'cygnus',
    name: 'Cygnus',
    commonName: 'The Swan',
    stars: [31, 32, 33], // Deneb, Sadr, Gienah
    connections: [
      [31, 32], [32, 33] // Cross/swan shape
    ],
    mythology: 'In Greek mythology, Cygnus represents several different swans. One story tells of Zeus transforming into a swan to seduce Leda, the queen of Sparta.',
    description: 'Also known as the Northern Cross, Cygnus flies along the Milky Way. Deneb, its brightest star, is one of the most distant first-magnitude stars.',
    season: 'summer',
    hemisphere: 'northern'
  },
  {
    id: 'crux',
    name: 'Crux',
    commonName: 'Southern Cross',
    stars: [35, 36, 37], // Acrux, Gacrux, Mimosa
    connections: [
      [35, 36], [37, 36] // Cross shape
    ],
    mythology: 'The Southern Cross was known to ancient civilizations in the southern hemisphere. It became a symbol of navigation for southern explorers and is featured on several national flags.',
    description: 'The smallest of the 88 constellations, but one of the most distinctive. It points toward the South Celestial Pole and is visible only from southern latitudes.',
    season: 'visible year-round',
    hemisphere: 'southern'
  },
  {
    id: 'scorpius',
    name: 'Scorpius',
    commonName: 'The Scorpion',
    stars: [39, 45], // Antares, Shaula
    connections: [
      [39, 45] // Simplified scorpion body
    ],
    mythology: 'Scorpius represents the scorpion that killed Orion in Greek mythology. The gods placed both in the sky, but on opposite sides so they would never fight again.',
    description: 'A zodiacal constellation featuring the red supergiant Antares. Its curved line of stars resembles a scorpion\'s tail and is prominent in summer skies.',
    season: 'summer',
    hemisphere: 'southern'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    commonName: 'The Twins',
    stars: [40, 44], // Pollux, Castor
    connections: [
      [40, 44] // The twin stars
    ],
    mythology: 'Gemini represents the twins Castor and Pollux from Greek mythology. They were the sons of Leda but had different fathers - Castor was mortal while Pollux was immortal.',
    description: 'A zodiacal constellation featuring the bright stars Castor and Pollux. The constellation is home to the open cluster M35 and is best visible in winter.',
    season: 'winter',
    hemisphere: 'northern'
  },
  {
    id: 'taurus',
    name: 'Taurus',
    commonName: 'The Bull',
    stars: [42, 47], // Aldebaran, Elnath
    connections: [
      [42, 47] // Bull's head
    ],
    mythology: 'Taurus represents the bull form taken by Zeus to abduct Europa in Greek mythology. Only the front half of the bull is shown in the sky.',
    description: 'A zodiacal constellation featuring the red giant Aldebaran and the Pleiades star cluster. The V-shaped Hyades cluster forms the bull\'s face.',
    season: 'winter',
    hemisphere: 'northern'
  },
  {
    id: 'aquila',
    name: 'Aquila',
    commonName: 'The Eagle',
    stars: [43], // Altair
    connections: [],
    mythology: 'Aquila represents the eagle that carried Zeus\'s thunderbolts in Greek mythology. It was also the eagle that abducted Ganymede to serve as cupbearer to the gods.',
    description: 'Features the bright star Altair, one of the vertices of the Summer Triangle. The constellation lies along the Milky Way and is rich in star fields.',
    season: 'summer',
    hemisphere: 'northern'
  }
];
