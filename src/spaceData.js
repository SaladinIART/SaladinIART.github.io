// Content for the /space page. Plain data, no imports, so the build script can read it in Node.
// Every fact carries reference numbers that point into `spaceReferences` below.

export const spaceMeta = {
  title: "Space Exploration: 2026, 2027 and Beyond | Salbotics",
  description:
    "Where space exploration stands at the end of 2026 and what is planned for 2027 and beyond: Mars rovers and how they are powered, how Curiosity " +
    "launched, landed and works on Mars, Artemis II, Mangalyaan, agency budgets, Malaysia's MYSA and films, with sources.",
  updated: "28 December 2026",
};

export const spaceHero = {
  kicker: "Space exploration · status at the end of 2026",
  title: "Where space exploration stands right now.",
  sub:
    "A plain-language guide to the robots on Mars, the year's biggest missions, what each major space agency " +
    "is working on, and what is planned for 2027 and beyond. Every fact links to its source, and dates say when it was last confirmed.",
};

// Stat tiles shown under the hero.
export const spaceStats = [
  { value: "406,771 km", label: "Farthest humans have ever travelled from Earth (Artemis II, 6 Apr 2026)", refs: [1] },
  { value: "2", label: "Rovers still working on Mars: Curiosity and Perseverance", refs: [5, 6] },
  { value: "3 to 22 min", label: "One-way radio delay to Mars, depending on where the planets are", refs: [20] },
  { value: "92", label: "Launches China made in 2025, up 35% on 2024", refs: [13] },
];

// Rover timeline infographic. Years are calendar years on the surface (or planned).
export const timelineRange = { start: 1995, end: 2032 };

export const rovers = [
  {
    name: "Sojourner",
    agency: "NASA",
    site: "Ares Vallis",
    from: 1997.5,
    to: 1997.75,
    state: "ended",
    note: "First wheeled rover on Mars. Drove about 100 m in under three months.",
    refs: [5],
  },
  {
    name: "Spirit",
    agency: "NASA",
    site: "Gusev crater",
    from: 2004.0,
    to: 2010.25,
    state: "ended",
    note: "Planned for 90 days, worked for six years. Drove 7.73 km before getting stuck in soft sand.",
    refs: [5],
  },
  {
    name: "Opportunity",
    agency: "NASA",
    site: "Meridiani Planum",
    from: 2004.1,
    to: 2018.45,
    state: "ended",
    note: "Drove 45.16 km over 14 years. Went silent in a planet-wide dust storm in June 2018.",
    refs: [5],
  },
  {
    name: "Curiosity",
    agency: "NASA",
    site: "Gale crater",
    from: 2012.6,
    to: 2026.99,
    state: "active",
    note:
      "Nuclear-powered, car-sized lab climbing Mount Sharp. In early 2026 it finished months of work on " +
      "\"boxwork\" ridges, mineral veins left by ancient groundwater.",
    refs: [5, 7],
  },
  {
    name: "Zhurong",
    agency: "CNSA",
    site: "Utopia Planitia",
    from: 2021.37,
    to: 2022.38,
    state: "ended",
    note:
      "China's first rover and the first non-American rover to work on Mars. Drove 1,921 m, then dust on its " +
      "solar panels stopped it waking after the 2022 winter.",
    refs: [5, 14],
  },
  {
    name: "Perseverance",
    agency: "NASA",
    site: "Jezero crater",
    from: 2021.13,
    to: 2026.99,
    state: "active",
    note:
      "Collecting rock cores for a future return to Earth. Back to normal work in December 2026 after a " +
      "month-long radio fault (see below).",
    refs: [5, 6, 138],
  },
  {
    name: "IDEFIX",
    agency: "CNES / DLR on JAXA's MMX",
    site: "Phobos (Mars moon)",
    from: 2029.0,
    to: 2029.3,
    state: "planned",
    note: "25 kg rover to be dropped from about 40 m onto Phobos around 2029, for about 100 days of driving.",
    refs: [17, 18],
  },
  {
    name: "Rosalind Franklin",
    agency: "ESA",
    site: "Oxia Planum (planned)",
    from: 2030.5,
    to: 2031.5,
    state: "planned",
    note: "Will be the first rover able to drill 2 m below the surface, where life signs are better protected.",
    refs: [16],
  },
];

export const roverDistance = {
  title: "Distance driven on Mars",
  unit: "km",
  note:
    "Curiosity is still driving and is not shown, because our sources give no confirmed 2026 total. " +
    "Perseverance's figure is from August 2026.",
  rows: [
    { name: "Opportunity", value: 45.16, refs: [5] },
    { name: "Perseverance", value: 45.13, refs: [6] },
    { name: "Spirit", value: 7.73, refs: [5] },
    { name: "Zhurong", value: 1.92, refs: [5] },
    { name: "Sojourner", value: 0.1, refs: [5] },
  ],
};

export const signalDelay = {
  title: "How long a radio signal takes, one way",
  note:
    "Light-time = distance ÷ speed of light. This is why rovers drive themselves between commands: a " +
    "question and its answer can take 45 minutes.",
  rows: [
    { name: "Moon (average)", seconds: 1.28, label: "1.3 seconds", refs: [21] },
    { name: "Mars at its closest", seconds: 182, label: "about 3 minutes", refs: [20] },
    { name: "Mars at its farthest", seconds: 1339, label: "about 22 minutes", refs: [20] },
  ],
};

export const marsNow = {
  label: "mars, right now",
  title: "Two working rovers, one lost orbiter, and a sample return being rethought.",
  paragraphs: [
    {
      text:
        "Perseverance landed in Jezero crater, an old lake bed, in February 2021. Its job is to find rocks that " +
        "could hold signs of ancient life and seal cores of them in tubes. In July 2024 it found \"Cheyava " +
        "Falls\", a rock with leopard-spot patterns that can form through microbial chemistry. A June 2026 paper " +
        "still could not say whether the spots are biological. Its helicopter, Ingenuity, made 72 flights before " +
        "a damaged blade ended its mission in January 2024.",
      refs: [6],
    },
    {
      text:
        "On 30 October 2026 Perseverance's main UHF radio, which relays large data through Mars orbiters, " +
        "stopped answering. The backup radio then transmitted at only about half power, so NASA stopped using " +
        "both and paused science. Work restarted on 1 December, and the main radio was back in normal use on 9 " +
        "December. The Mars Odyssey orbiter was not so lucky: a reaction wheel failed, its fuel was almost gone, " +
        "and NASA ended its mission on 7 December after 25 years.",
      refs: [8, 137, 138],
    },
    {
      text:
        "The plan to bring Perseverance's samples home has changed. NASA and ESA's Mars Sample Return was paused " +
        "in 2023 after its cost grew to about $11 billion, and was cancelled in early 2026. NASA has started a new " +
        "study of how to retrieve the samples, with a team starting in January 2027. China plans its own Mars " +
        "sample return, Tianwen-3, launching around 2028.",
      refs: [9, 14],
    },
  ],
};

export const advances = {
  label: "the year's big advances",
  title: "What changed in space in 2026.",
  items: [
    {
      tag: "Crewed flight",
      title: "Artemis II takes four people around the Moon",
      body:
        "On 1 April 2026 NASA's SLS rocket launched Reid Wiseman, Victor Glover, Christina Koch and Canada's " +
        "Jeremy Hansen in the Orion capsule Integrity. They looped around the Moon, came within about 6,545 km " +
        "of its surface, and reached 406,771 km from Earth, beating Apollo 13's 1970 record. It was the first " +
        "crewed flight beyond low Earth orbit since 1972. They splashed down in the Pacific on 10 April.",
      why: "It proves the rocket and capsule that later Artemis crews will ride to the Moon.",
      refs: [1, 2],
    },
    {
      tag: "Reusable rockets",
      title: "Starship reaches orbit and is caught whole",
      body:
        "SpaceX flew the larger Version 3 Starship for the first time in May 2026, and the upper stage reached " +
        "orbit in September, on Flight 14. On Flight 15, in November, the launch tower's arms caught the ship, the " +
        "first catch of an upper stage, after the booster catch was called off. On Flight 16, on 21 and 22 " +
        "December, the tower caught both the booster and the ship.",
      why:
        "A fully reusable heavy rocket would cut launch costs sharply. NASA's Moon lander version also needs " +
        "in-orbit refuelling, about ten tanker flights per landing, which has not been demonstrated yet.",
      refs: [3, 4, 19, 140],
    },
    {
      tag: "Sample return",
      title: "China samples a quasi-moon asteroid",
      body:
        "Tianwen-2, launched in May 2025, arrived at asteroid Kamo'oalewa in July 2026 after about 400 days and " +
        "a billion kilometres. Kamo'oalewa travels alongside Earth around the Sun and may be a piece knocked off " +
        "the Moon. On 5 December the probe touched down briefly and collected material, which is due back on " +
        "Earth in late 2027.",
      why: "A sample would test the idea that some near-Earth asteroids are fragments of the Moon.",
      refs: [12, 14, 135],
    },
    {
      tag: "Mars moons",
      title: "Japan launches a mission to bring back part of Phobos",
      body:
        "JAXA's Martian Moons eXploration (MMX) launched on an H3 rocket on 20 October 2026. It reaches Mars in " +
        "2027, studies Phobos and Deimos, drops the French-German IDEFIX rover onto Phobos around 2029, and aims " +
        "to return at least 10 g of Phobos to Earth in 2031.",
      why: "It would be the first sample ever returned from the Mars system.",
      refs: [17, 18],
    },
    {
      tag: "Planetary defence",
      title: "Hera reaches the asteroid DART hit",
      body:
        "In 2022 NASA's DART spacecraft hit the small moonlet Dimorphos and shortened its orbit around Didymos by " +
        "33 minutes, the first time people moved an asteroid. ESA's Hera, launched in October 2024, sent close-ups " +
        "of the crater in November 2026. In December it was 27 km away and moving in to between 13 and 25 km " +
        "for detailed study.",
      why: "Those measurements show how much push a real asteroid deflection would need.",
      refs: [15, 113, 168],
    },
    {
      tag: "Mercury",
      title: "BepiColombo reaches Mercury after eight years",
      body:
        "The European and Japanese mission entered orbit on 21 November 2026 and split into its two orbiters on 9 " +
        "December. Both begin science in April 2027.",
      why: "It is the first mission to study Mercury with two spacecraft at once.",
      refs: [139, 169],
    },
  ],
};

// Agency roadmap infographic: one row per agency, milestones placed on a 2026 to 2031 axis.
export const roadmapRange = { start: 2026, end: 2032 };

export const agencies = [
  {
    name: "NASA",
    country: "United States",
    now:
      "Artemis II flew in April 2026. Artemis III is now a 2027 test in Earth orbit, docking Orion with the " +
      "commercial Moon landers, and its rocket is already in pad tests. The first landing moves to Artemis IV in early 2028. The Lunar Gateway " +
      "station was cancelled in March 2026. On Mars, two rovers are still working.",
    milestones: [
      { year: 2026.25, label: "Artemis II Moon flyby", done: true },
      { year: 2027.5, label: "Artemis III docking test" },
      { year: 2028.1, label: "Artemis IV landing" },
    ],
    refs: [1, 2, 9, 141],
  },
  {
    name: "CNSA",
    country: "China",
    now:
      "China launched 92 times in 2025. Tianwen-2 collected a sample from asteroid Kamo'oalewa in December 2026. The " +
      "Chang'e-7 lunar south pole mission slipped from 2026 to 2027, and Tianwen-3 aims to return Mars samples, launching around 2028.",
    milestones: [
      { year: 2026.93, label: "Tianwen-2 takes sample", done: true },
      { year: 2027.9, label: "Asteroid sample lands" },
      { year: 2028.9, label: "Tianwen-3 to Mars" },
      { year: 2031, label: "Mars samples home" },
    ],
    refs: [13, 14, 135, 152],
  },
  {
    name: "ESA",
    country: "Europe",
    now:
      "Hera reached the Didymos asteroid pair and on 25 November 2026 sent close-ups of the crater DART left, and BepiColombo, built with JAXA, " +
      "entered orbit around Mercury on 21 November. The Plato planet-hunting telescope is due to launch in April 2027. The Rosalind Franklin Mars rover now has a 2028 launch " +
      "with NASA help, after Europe ended its partnership with Russia.",
    milestones: [
      { year: 2026.9, label: "Hera at Didymos", done: true },
      { year: 2028.8, label: "Rosalind Franklin launch" },
      { year: 2030.5, label: "Rover lands on Mars" },
    ],
    refs: [16, 113, 139, 147],
  },
  {
    name: "JAXA",
    country: "Japan",
    now:
      "MMX launched in October 2026 and is on its way to Mars. It will put the first rover on Phobos and bring " +
      "a sample of it back in 2031.",
    milestones: [
      { year: 2026.8, label: "MMX launch", done: true },
      { year: 2027.7, label: "Arrives at Mars" },
      { year: 2029, label: "IDEFIX on Phobos" },
      { year: 2031, label: "Phobos sample home" },
    ],
    refs: [17, 18],
  },
  {
    name: "ISRO",
    country: "India",
    now:
      "India's first uncrewed Gaganyaan test slipped from December 2026 to February 2027 or later, and the first " +
      "crewed flight is now scheduled for 2028. The first Bharatiya Antariksh Station module and the " +
      "Chandrayaan-4 lunar sample return are also targeted for 2028.",
    milestones: [
      { year: 2027.12, label: "Gaganyaan-1 (uncrewed)" },
      { year: 2028.3, label: "First crewed flight" },
      { year: 2028.9, label: "First station module" },
    ],
    refs: [144, 145, 154, 155],
  },
  {
    name: "MYSA",
    country: "Malaysia",
    now:
      "Malaysia's space law (Act 834) took full effect in January 2025. MYSA is preparing a national remote " +
      "sensing satellite for 2028 and studying sites for a rocket launch pad by 2029.",
    milestones: [
      { year: 2028.3, label: "Remote sensing satellite" },
      { year: 2029.4, label: "Launch pad target" },
    ],
    refs: [39, 41, 42],
  },
];

export const spaceReferences = [
  { id: 1, title: "Artemis II", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Artemis_II" },
  { id: 2, title: "Artemis program", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Artemis_program" },
  {
    id: 3,
    title: "SpaceX launches Starship on 22-hour Flight 15 test, but aborts booster catch (13 Nov 2026)",
    publisher: "Space.com",
    href: "https://www.space.com/space-exploration/launches-spacecraft/spacex-starship-flight-15-chopsticks-double-catch-super-heavy-ship",
  },
  { id: 4, title: "SpaceX Starship", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/SpaceX_Starship" },
  { id: 5, title: "Mars rover", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Mars_rover" },
  {
    id: 6,
    title: "Perseverance (rover)",
    publisher: "Wikipedia",
    href: "https://en.wikipedia.org/wiki/Perseverance_(rover)",
  },
  {
    id: 7,
    title: "Curiosity Blog, Sols 4838-4844: Wrapping Up the Boxwork Terrain (Mar 2026)",
    publisher: "NASA Science",
    href: "https://science.nasa.gov/blog/curiosity-blog-sols-4838-4844-wrapping-up-the-boxwork-terrain/",
  },
  {
    id: 8,
    title: "NASA's Perseverance, Odyssey Teams Investigate Technical Issues (19 Nov 2026)",
    publisher: "NASA Science",
    href: "https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/",
  },
  {
    id: 9,
    title: "NASA-ESA Mars Sample Return",
    publisher: "Wikipedia",
    href: "https://en.wikipedia.org/wiki/NASA-ESA_Mars_Sample_Return",
  },
  {
    id: 10,
    title: "Gaganyaan first test flight set for December 2026, ISRO chief confirms",
    publisher: "Indian Defence News",
    href: "https://www.indiandefensenews.in/2026/11/gaganyaan-first-test-flight-set-for.html",
  },
  { id: 11, title: "Gaganyaan", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Gaganyaan" },
  {
    id: 12,
    title: "China's Tianwen-2 probe reaches target asteroid, starts scientific exploration (6 Jul 2026)",
    publisher: "Xinhua",
    href: "https://english.news.cn/20260706/6b59ac45efe64aeaa9e16b581aa2d798/c.html",
  },
  {
    id: 13,
    title: "China to carry out intensive space missions in 2026: CNSA (18 Apr 2026)",
    publisher: "gov.cn / Xinhua",
    href: "https://english.www.gov.cn/english.www.gov.cn/news/202604/18/content_WS69e2e00ec6d00ca5f9a0a807.html",
  },
  {
    id: 14,
    title: "Planetary Exploration of China",
    publisher: "Wikipedia",
    href: "https://en.wikipedia.org/wiki/Planetary_Exploration_of_China",
  },
  {
    id: 15,
    title: "AIDA (DART and Hera)",
    publisher: "Wikipedia",
    href: "https://en.wikipedia.org/wiki/AIDA_(international_space_cooperation)",
  },
  {
    id: 16,
    title: "FAQ: The 'rebirth' of ESA's ExoMars Rosalind Franklin mission",
    publisher: "ESA",
    href: "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Exploration/ExoMars/FAQ_The_rebirth_of_ESA_s_ExoMars_Rosalind_Franklin_mission",
  },
  {
    id: 17,
    title: "Japan launches 5-year Mars moon sample mission (20 Oct 2026)",
    publisher: "Nation Thailand",
    href: "https://www.nationthailand.com/news/40072521",
  },
  {
    id: 18,
    title: "Off to the moons of Mars: MMX mission and IDEFIX rover ready for launch (1 Sep 2026)",
    publisher: "DLR",
    href: "https://www.dlr.de/en/latest/news/2026/off-to-the-moons-of-mars-mmx-mission-and-idefix-rover-ready-for-launch",
  },
  {
    id: 19,
    title: "Starship Propellant Transfer Demonstration",
    publisher: "Wikipedia",
    href: "https://en.wikipedia.org/wiki/Starship_Propellant_Transfer_Demonstration",
  },
  {
    id: 20,
    title: "Mars Fact Sheet (distance from Earth: 54.6 to 401.3 million km)",
    publisher: "NASA NSSDCA",
    href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
  },
  {
    id: 21,
    title: "Moon Fact Sheet (mean distance 384,400 km)",
    publisher: "NASA NSSDCA",
    href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
  },
  {
    id: 22,
    title: "Which global space exploration missions are planned for 2026 and 2027? (27 May 2026)",
    publisher: "New Space Economy",
    href: "https://newspaceeconomy.ca/2026/05/27/which-global-space-exploration-missions-are-planned-for-2026-and-2027/",
  },
];

// Photos load at view time from NASA's public Image and Video Library API, so each one links to its
// original page and credits the NASA centre that took it. NASA imagery is generally not copyrighted.
export const spacePhotos = {
  hero: {
    commons: "Hellas Chaos on Mars.jpg",
    caption: "Hellas Chaos on Mars, photographed by ESA's Mars Express orbiter.",
    alt: "Rugged, broken ground in the Hellas basin on Mars, seen from orbit",
  },
  mars: {
    commons: "Jezero Crater delta ESA23163264.jpeg",
    caption: "The ancient river delta in Jezero crater, where Perseverance works, seen by ESA's Mars Express.",
    alt: "An old river delta inside Jezero crater on Mars, seen from orbit",
  },
  hera: {
    commons: "ESA Hera first close-up of Didymos.png",
    caption: "ESA's Hera: first close-up view of the Didymos asteroid pair.",
    alt: "Close-up of the Didymos asteroid taken by ESA's Hera spacecraft",
  },
  idefix: {
    commons: 'MMX Rover "IDEFIX" crash-pads and solar panels.jpg',
    caption: "IDEFIX, the French-German rover flying on Japan's MMX mission, before shipping to Japan.",
    alt: "The small IDEFIX rover folded up with its solar panels and crash pads",
  },
};
