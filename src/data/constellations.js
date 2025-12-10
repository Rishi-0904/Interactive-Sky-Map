// Constellation data with star connections and mythology
export const constellationData = [
  {
    id: 'ursa-major',
    name: 'Ursa Major',
    commonName: 'Big Dipper',
    stars: [11, 12, 13, 14, 15, 16, 17], // Dubhe, Merak, Phecda, Megrez, Alioth, Mizar, Alkaid
    connections: [
      [11, 12], // Dubhe to Merak (pointer stars)
      [12, 13], // Merak to Phecda
      [13, 14], // Phecda to Megrez
      [14, 11], // Megrez to Dubhe (close the bowl)
      [14, 15], // Megrez to Alioth (handle starts)
      [15, 16], // Alioth to Mizar
      [16, 17]  // Mizar to Alkaid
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
      // Belt
      [19, 20], // Mintaka to Alnilam
      [20, 21], // Alnilam to Alnitak
      // Shoulders
      [8, 18],  // Betelgeuse to Bellatrix
      // Body connections
      [8, 19],  // Betelgeuse to Mintaka
      [18, 21], // Bellatrix to Alnitak
      // Legs
      [6, 21],  // Rigel to Alnitak
      [22, 19], // Saiph to Mintaka
      // Bottom
      [6, 22]   // Rigel to Saiph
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
      [24, 23], // Caph to Schedar
      [23, 25], // Schedar to Gamma Cas
      [25, 26], // Gamma Cas to Ruchbah
      [26, 27]  // Ruchbah to Segin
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
      [28, 30], // Regulus to Algieba  
      [30, 29]  // Algieba to Denebola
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
      [31, 32], // Deneb to Sadr
      [32, 33]  // Sadr to Gienah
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
      [35, 36], // Acrux to Gacrux (vertical)
      [37, 36]  // Mimosa to Gacrux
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
    stars: [39, 45, 60, 67], // Antares, Shaula, Dschubba, Graffias
    connections: [
      [67, 60], // Graffias to Dschubba
      [60, 39], // Dschubba to Antares
      [39, 45]  // Antares to Shaula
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
    stars: [40, 44, 51], // Pollux, Castor, Alhena
    connections: [
      [40, 44], // Pollux to Castor (the twin stars)
      [40, 51]  // Pollux to Alhena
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
      [42, 47] // Aldebaran to Elnath (Bull's head)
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
  },
  {
    id: 'canis-major',
    name: 'Canis Major',
    commonName: 'The Great Dog',
    stars: [1, 77, 78, 79], // Sirius, Adhara, Wezen, Aludra
    connections: [
      [1, 77],  // Sirius to Adhara
      [77, 78], // Adhara to Wezen
      [78, 79]  // Wezen to Aludra
    ],
    mythology: 'Canis Major represents one of Orion\'s hunting dogs. The constellation is dominated by Sirius, the brightest star in the night sky.',
    description: 'Home to Sirius, the Dog Star, which is the brightest star visible from Earth. Canis Major follows its master Orion across the sky.',
    season: 'winter',
    hemisphere: 'both'
  },
  {
    id: 'ursa-minor',
    name: 'Ursa Minor',
    commonName: 'Little Dipper',
    stars: [34, 53], // Polaris, Kochab
    connections: [
      [34, 53] // Polaris to Kochab
    ],
    mythology: 'Ursa Minor represents Arcas, the son of Callisto. When Arcas tried to kill his mother (who had been turned into a bear), Zeus transformed him into a bear as well.',
    description: 'Contains Polaris, the North Star, which lies very close to the North Celestial Pole. Navigators have used Polaris for centuries to find true north.',
    season: 'visible year-round',
    hemisphere: 'northern'
  },
  {
    id: 'andromeda',
    name: 'Andromeda',
    commonName: 'The Chained Princess',
    stars: [75, 76], // Mirach, Almach
    connections: [
      [75, 76] // Mirach to Almach
    ],
    mythology: 'Andromeda was the daughter of Cassiopeia and Cepheus. She was chained to a rock as a sacrifice to the sea monster Cetus, but was saved by Perseus.',
    description: 'Famous for containing the Andromeda Galaxy (M31), the nearest large galaxy to our Milky Way. The galaxy is visible to the naked eye on clear nights.',
    season: 'autumn',
    hemisphere: 'northern'
  },
  {
    id: 'pegasus',
    name: 'Pegasus',
    commonName: 'The Winged Horse',
    stars: [84, 85, 86, 87], // Markab, Enif, Scheat, Algenib
    connections: [
      [84, 86], // Markab to Scheat
      [86, 87], // Scheat to Algenib
      [87, 84], // Algenib to Markab (complete the square)
      [84, 85]  // Markab to Enif (horse's nose)
    ],
    mythology: 'Pegasus was the winged horse born from the blood of Medusa when Perseus beheaded her. He was later tamed by Bellerophon.',
    description: 'The Great Square of Pegasus is one of the easiest asterisms to identify in the autumn sky. The constellation represents a flying horse upside down.',
    season: 'autumn',
    hemisphere: 'northern'
  },
  {
    id: 'lyra',
    name: 'Lyra',
    commonName: 'The Lyre',
    stars: [4], // Vega
    connections: [],
    mythology: 'Lyra represents the lyre of Orpheus, the legendary musician. After Orpheus\'s death, Zeus placed his lyre among the stars.',
    description: 'A small but prominent constellation featuring Vega, the fifth brightest star in the sky. Vega is part of the Summer Triangle asterism.',
    season: 'summer',
    hemisphere: 'northern'
  },
  {
    id: 'bootes',
    name: 'Boötes',
    commonName: 'The Herdsman',
    stars: [3], // Arcturus
    connections: [],
    mythology: 'Boötes is said to represent a herdsman or plowman. In some versions, he drives the oxen of Ursa Major around the pole.',
    description: 'Dominated by Arcturus, the fourth brightest star in the sky. Arcturus can be found by following the arc of the Big Dipper\'s handle.',
    season: 'spring',
    hemisphere: 'northern'
  },
  {
    id: 'virgo',
    name: 'Virgo',
    commonName: 'The Maiden',
    stars: [38], // Spica
    connections: [],
    mythology: 'Virgo is often associated with Demeter, the goddess of harvest, or her daughter Persephone. The constellation rises in spring, heralding planting season.',
    description: 'The second-largest constellation in the sky, featuring Spica. The Virgo Cluster of galaxies lies within this constellation.',
    season: 'spring',
    hemisphere: 'both'
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    commonName: 'The Archer',
    stars: [61, 62], // Kaus Australis, Nunki
    connections: [
      [61, 62] // Kaus Australis to Nunki
    ],
    mythology: 'Sagittarius is often depicted as a centaur archer. In Greek mythology, some say it represents Chiron, though he is more commonly associated with Centaurus.',
    description: 'A zodiacal constellation pointing toward the center of the Milky Way. The "Teapot" asterism is formed by its brightest stars.',
    season: 'summer',
    hemisphere: 'southern'
  },
  {
    id: 'draco',
    name: 'Draco',
    commonName: 'The Dragon',
    stars: [65, 66], // Eltanin, Rastaban
    connections: [
      [65, 66] // Eltanin to Rastaban (dragon's head)
    ],
    mythology: 'Draco may represent Ladon, the dragon that guarded the golden apples in the Garden of the Hesperides, slain by Hercules.',
    description: 'A long, winding constellation that wraps around Ursa Minor. Thuban, once the pole star around 2700 BC, is found in Draco.',
    season: 'visible year-round',
    hemisphere: 'northern'
  },
  {
    id: 'perseus',
    name: 'Perseus',
    commonName: 'The Hero',
    stars: [56, 57], // Mirfak, Algol
    connections: [
      [56, 57] // Mirfak to Algol
    ],
    mythology: 'Perseus was the Greek hero who killed Medusa and rescued Andromeda. He used Medusa\'s head as a weapon, turning enemies to stone.',
    description: 'Contains the famous variable star Algol, the "Demon Star." The annual Perseid meteor shower appears to radiate from this constellation.',
    season: 'autumn',
    hemisphere: 'northern'
  },
  {
    id: 'aries',
    name: 'Aries',
    commonName: 'The Ram',
    stars: [71, 72, 73], // Hamal, Sheratan, Mesarthim
    connections: [
      [71, 72], // Hamal to Sheratan
      [72, 73]  // Sheratan to Mesarthim
    ],
    mythology: 'Aries represents the golden ram whose fleece was sought by Jason and the Argonauts. Zeus placed the ram in the sky after it saved the children Phrixus and Helle.',
    description: 'A zodiacal constellation that once marked the vernal equinox. Due to precession, the equinox has moved to Pisces.',
    season: 'autumn',
    hemisphere: 'northern'
  },
  {
    id: 'corona-borealis',
    name: 'Corona Borealis',
    commonName: 'Northern Crown',
    stars: [98, 99], // Alphekka, Nusakan
    connections: [
      [98, 99] // Alphekka to Nusakan
    ],
    mythology: 'The crown was given by Dionysus to Ariadne, who helped Theseus escape the Labyrinth. After her death, Dionysus placed the crown in the sky.',
    description: 'A small semicircular constellation between Boötes and Hercules. Its distinctive arc shape makes it easy to identify.',
    season: 'summer',
    hemisphere: 'northern'
  },
  {
    id: 'hercules',
    name: 'Hercules',
    commonName: 'The Hero',
    stars: [63, 100, 101], // Rasalgethi, Kornephoros, Zeta Herculis
    connections: [
      [63, 100], // Rasalgethi to Kornephoros
      [100, 101] // Kornephoros to Zeta Herculis
    ],
    mythology: 'Hercules was the greatest of the Greek heroes, famous for his twelve labors. The constellation depicts him kneeling.',
    description: 'The fifth-largest constellation, containing the Great Globular Cluster M13. Despite its size, it has no very bright stars.',
    season: 'summer',
    hemisphere: 'northern'
  },
  {
    id: 'centaurus',
    name: 'Centaurus',
    commonName: 'The Centaur',
    stars: [10, 95, 96, 105], // Hadar, Rigil Kentaurus, Menkent, Epsilon Centauri
    connections: [
      [95, 10],  // Rigil Kentaurus to Hadar
      [10, 105], // Hadar to Epsilon Centauri
      [105, 96]  // Epsilon Centauri to Menkent
    ],
    mythology: 'Centaurus represents Chiron, the wise centaur who taught many Greek heroes. Unlike other centaurs, Chiron was known for his wisdom and kindness.',
    description: 'Contains Alpha Centauri, the closest star system to our Sun. The constellation is best viewed from the Southern Hemisphere.',
    season: 'spring',
    hemisphere: 'southern'
  }
];
