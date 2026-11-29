// Curiosity (Mars Science Laboratory): how the mission works, from launch pad to science on Mars, and the
// engineering problems it had to solve. Plain data; reference numbers point at curiosityReferences below.

export const curiositySop = {
  label: "curiosity, step by step",
  title: "How Curiosity got from a launch pad to doing science on Mars.",
  intro:
    "Curiosity is the car-sized rover of NASA's Mars Science Laboratory mission. Below is the general sequence the mission followed, a bit like a standard operating procedure: each phase has a job, a set of checks, and a hand-over to the next. The numbers are the planned or reported values from the mission.",
  introRefs: [63, 64],
  phases: [
    {
      id: "launch",
      step: "1. Launch",
      when: "26 Nov 2011",
      title: "Leave Earth on an Atlas V 541",
      body:
        "The rover, folded inside its aeroshell and attached to a solar-powered cruise stage, launched from Cape Canaveral on an Atlas V 541 rocket. The launch date sat inside a short window when Earth and Mars line up for an efficient transfer, which comes round about every 26 months.",
      checks: ["Spacecraft sealed and cleaned to planetary protection limits", "MMRTG fitted for power and warmth", "Countdown, lift-off, upper stage burns towards Mars"],
      refs: [63],
    },
    {
      id: "cruise",
      step: "2. Cruise",
      when: "Nov 2011 to Aug 2012",
      title: "Coast about 567 million km",
      body:
        "For roughly eight months the spacecraft coasted on a curved path to Mars. Engineers tracked it by radio, fired small thrusters for trajectory correction manoeuvres to aim at the landing site, and tested the landing software.",
      checks: ["Trajectory correction manoeuvres", "Health checks and software updates", "Instrument checkouts"],
      refs: [65, 67],
    },
    {
      id: "approach",
      step: "3. Approach",
      when: "Final weeks",
      title: "Line up for one shot",
      body:
        "In the last days the team refined the aim and loaded the final entry parameters. About ten minutes before entry the cruise stage was dropped and two 75 kg tungsten balance masses were thrown off, shifting the centre of mass so the capsule could fly with lift.",
      checks: ["Final aim point loaded", "Cruise stage separated", "Two 75 kg balance masses ejected"],
      refs: [66, 67],
    },
    {
      id: "edl",
      step: "4. Entry, descent and landing",
      when: "6 Aug 2012, about 7 minutes",
      title: "Slow from about 5.9 km/s to a gentle touchdown",
      body:
        "The capsule hit the top of the atmosphere at about 5.9 km/s (about 21,000 km/h). Its heat shield reached about 2,100 °C and the craft felt over 11 g. It steered by banking, deployed a supersonic parachute, dropped the heat shield, then fell free of the backshell and used eight rocket engines. Finally a 'sky crane' lowered the rover on 7.5 m cables and set it down at about 0.75 m/s in Gale crater. All of this ran on its own, because a radio signal took about 13.8 minutes each way.",
      checks: ["Guided hypersonic entry", "Parachute at about Mach 1.7", "Powered descent and sky crane", "Cables cut, descent stage flies away"],
      refs: [65, 66, 67],
    },
    {
      id: "checkout",
      step: "5. Commissioning",
      when: "First weeks on Mars",
      title: "Wake up, update, test",
      body:
        "After landing the rover raised its mast and antennas, switched to surface flight software, and tested its wheels, arm and instruments one by one before starting long drives.",
      checks: ["Mast and antennas deployed", "Flight software swapped to surface version", "First drive and first laser shots"],
      refs: [64, 68],
    },
    {
      id: "surface",
      step: "6. Surface science",
      when: "Aug 2012 to today",
      title: "Drive, look, touch, drill, analyse, repeat",
      body:
        "Since 2012 Curiosity has climbed Mount Sharp, reading its rock layers like pages of a history book. Its main result so far: Gale crater once held lakes with the chemistry that simple life could have used.",
      checks: ["Daily plan sent from Earth", "Drives and science activities", "Data returned through orbiters"],
      refs: [64, 7],
    },
  ],
  stats: [
    { value: "899 kg", label: "Rover mass, too heavy for the airbags used by earlier rovers", refs: [63] },
    { value: "567 million km", label: "Distance flown from Earth to Mars", refs: [67] },
    { value: "~7 min", label: "From top of the atmosphere to the ground", refs: [65, 67] },
    { value: "13.8 min", label: "One-way radio delay on landing day", refs: [65] },
  ],
};

// Events along the entry, descent and landing profile, in seconds after entry and kilometres altitude.
// Times are approximate, rounded for the diagram.
export const edlEvents = [
  { key: "entry", label: "Entry interface", detail: "~125 km up, ~5.9 km/s", refs: [66] },
  { key: "heat", label: "Peak heating", detail: "heat shield ~2,100 °C, 11–12 g", refs: [65, 66] },
  { key: "masses", label: "Six 25 kg masses dropped", detail: "capsule rebalanced for the parachute", refs: [66, 67] },
  { key: "chute", label: "Parachute opens", detail: "~11 km up, about Mach 1.7", refs: [65, 67] },
  { key: "shield", label: "Heat shield jettisoned", detail: "radar can now see the ground", refs: [65] },
  { key: "backshell", label: "Backshell separation", detail: "~1.6 km up, ~120 m/s", refs: [65, 67] },
  { key: "powered", label: "Powered descent", detail: "eight throttleable engines", refs: [65, 67] },
  { key: "crane", label: "Sky crane", detail: "rover lowered on 7.5 m cables", refs: [67] },
  { key: "touchdown", label: "Touchdown", detail: "~0.75 m/s, cables cut, descent stage flies away", refs: [65, 67] },
];

export const curiosityOps = {
  label: "how curiosity works on mars",
  title: "A day on Mars: plan on Earth, act on Mars, learn overnight.",
  intro:
    "A Mars day (a sol) lasts about 24 hours 40 minutes. Because of the radio delay nobody drives Curiosity live. Instead, a team on Earth writes a complete plan for the next sol, the rover carries it out on its own, and the results come back through orbiters for the team to study before writing the next plan.",
  introRefs: [68, 64],
  loop: [
    { title: "Review the downlink", body: "Scientists and engineers check images, instrument data and rover health from the last sol." },
    { title: "Pick targets and write the plan", body: "The tactical team chooses drives and science targets; strategic planners keep the long route and goals in view." },
    { title: "Uplink commands", body: "The plan goes up by the Deep Space Network directly to the rover in the Martian morning, or through the MRO orbiter overnight." },
    { title: "Rover executes", body: "Curiosity drives (about 50 m on a typical drive sol), takes pictures, zaps rocks and works its arm, checking its own safety as it goes." },
    { title: "Downlink through orbiters", body: "Data goes up to orbiters such as MRO and Mars Odyssey in the afternoon pass, which forward it to Earth." },
  ],
  loopRefs: [68],
  solTypes: [
    { name: "Traverse sol", body: "Mostly driving to the next area of interest." },
    { name: "Approach sol", body: "Drive up close to a chosen rock." },
    { name: "Contact sol", body: "Use the arm instruments on a rock." },
    { name: "Sampling sol", body: "Drill or scoop, then deliver powder to the lab instruments." },
  ],
  solTypesRefs: [68],
  sampleChain: [
    { title: "Choose a target", body: "Orbital images and Mastcam pictures show which rock layers are worth a closer look." },
    { title: "Remote sensing", body: "ChemCam fires a laser at rocks up to about 7 m away and reads the flash to get their chemistry." },
    { title: "Contact science", body: "On the 2.1 m arm, MAHLI takes close-ups and APXS measures the elements in the rock surface." },
    { title: "Drill", body: "The drill hammers and spins a few centimetres into the rock to make powder." },
    { title: "Sieve and portion", body: "CHIMRA sieves the powder and drops small portions into the lab inlets." },
    { title: "Laboratory analysis", body: "CheMin finds which minerals are present with X-rays; SAM heats samples to look for organic molecules and gases." },
  ],
  sampleRefs: [64, 69],
  instruments: [
    { name: "Mastcam", what: "Colour and zoom cameras on the mast for landscapes and targets." },
    { name: "ChemCam", what: "Laser and telescope that reads rock chemistry from a distance. Built with France's space agency CNES." },
    { name: "MAHLI", what: "Hand-lens camera on the arm for close-ups of grains and textures." },
    { name: "APXS", what: "Measures the elements in rocks and soil. Provided by the Canadian Space Agency." },
    { name: "CheMin", what: "X-ray instrument that identifies minerals in drilled powder." },
    { name: "SAM", what: "Mini lab of ovens, a mass spectrometer and lasers that looks for organic compounds and gases." },
    { name: "RAD", what: "Measures radiation at the surface, useful for planning human trips." },
    { name: "DAN", what: "Fires neutrons into the ground to detect hidden water. Provided by Russia's space agency." },
    { name: "REMS", what: "Weather station measuring wind, temperature, pressure and humidity. Provided by Spain." },
    { name: "MARDI", what: "Downward camera that filmed the descent." },
  ],
  instrumentsRefs: [64],
};

export const curiosityChallenges = {
  label: "engineering challenges",
  title: "The hardest problems, and how people solved them.",
  intro:
    "Curiosity worked because engineers turned each big risk into a design choice, a test, or a new way of operating. Some problems were known before launch; others only showed up on Mars and were fixed from 200+ million kilometres away.",
  items: [
    {
      title: "Landing a 900 kg rover",
      problem: "Airbags, used for Pathfinder, Spirit and Opportunity, could not handle a rover this heavy, and landing legs would have needed a lander plus ramps.",
      solution: "The sky crane: a rocket-powered descent stage that hovers and lowers the rover on cables straight onto its wheels, then flies off to crash away from it.",
      refs: [63, 65],
    },
    {
      title: "Hitting a small target",
      problem: "Gale crater's floor is ringed by a mountain and crater walls, so the landing zone had to be far smaller than earlier rovers' huge ellipses.",
      solution: "Guided entry: offset balance masses gave the capsule lift, and it steered by rolling, shrinking the target to about 7 by 20 km.",
      refs: [65, 66, 67],
    },
    {
      title: "Seven minutes on its own",
      problem: "With about 14 minutes of radio delay, Earth could not intervene during landing.",
      solution: "Every step was automated and tested on Earth in simulations, drop tests and parachute tests, with orbiters listening in as it happened.",
      refs: [65, 67],
    },
    {
      title: "Surviving 2,100 °C",
      problem: "The heat of entry was greater than any earlier Mars lander had faced, because the capsule was so large and fast.",
      solution: "A heat shield made of PICA tiles, a light carbon material that slowly chars away and carries heat with it.",
      refs: [66, 67],
    },
    {
      title: "Wheels torn by sharp rocks",
      problem: "From 2013 the aluminium wheels showed holes and tears, worn by fixed, pointy rocks on hard ground.",
      solution: "Routes were replanned over softer ground using orbital maps, the team sometimes drove backwards, and in 2017 a traction control program cut the load on the front wheels by about 20%.",
      refs: [72, 73, 74],
    },
    {
      title: "A stuck drill",
      problem: "In December 2016 the drill's feed mechanism, which pushes the bit forward, stopped responding, probably because of a brake.",
      solution: "Engineers invented feed-extended drilling: the whole arm pushes the spinning bit, using its force sensor as a 'sense of touch'. Drilling was back by 2018.",
      refs: [69, 70, 71],
    },
    {
      title: "Cold nights and dusty skies",
      problem: "Solar power fades in dust storms and winter, and electronics must be kept warm at night.",
      solution: "A nuclear MMRTG gives steady power and spare heat day and night, so Curiosity has kept working through storms.",
      refs: [25, 26],
    },
    {
      title: "A computer fault far from home",
      problem: "Early in 2013 a memory fault hit the rover's main computer.",
      solution: "Curiosity carries two computers. The team switched to the backup, then upgraded software over the radio, as it has done several times since.",
      refs: [64, 74],
    },
  ],
};

export const curiosityReferences = [
  { id: 63, title: "Mars Science Laboratory", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Mars_Science_Laboratory" },
  { id: 64, title: "Curiosity (rover)", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Curiosity_(rover)" },
  {
    id: 65,
    title: "Mars rover lands in Gale Crater, kicking off $2.5 billion mission (Aug 2012)",
    publisher: "CBS News",
    href: "https://www.cbsnews.com/network/news/space/home/spacenews/files/080612_msl_landing.html",
  },
  {
    id: 66,
    title: "How Curiosity Will Land on Mars, Part 1: Entry (Jun 2012)",
    publisher: "The Planetary Society",
    href: "https://www.planetary.org/articles/06221711-how-curiosity-land-part-1",
  },
  { id: 67, title: "MSL Entry, Descent and Landing", publisher: "Spaceflight101", href: "https://spaceflight101.com/msl/?p=381" },
  { id: 68, title: "MSL Science Planning & Operations", publisher: "Spaceflight101", href: "https://spaceflight101.com/msl/?p=355" },
  {
    id: 69,
    title: "Curiosity's balky drill: The problem and solutions (Sep 2017)",
    publisher: "The Planetary Society",
    href: "https://www.planetary.org/articles/0906-curiosity-balky-drill-problem",
  },
  { id: 70, title: "Curiosity's New Drilling Technique (Feb 2018)", publisher: "NASA Science", href: "https://science.nasa.gov/resource/curiositys-new-drilling-technique/" },
  {
    id: 71,
    title: "NASA's Curiosity Rover Aims to Get Its Rhythm Back (May 2018)",
    publisher: "NASA JPL",
    href: "https://www.jpl.nasa.gov/news/nasas-curiosity-rover-aims-to-get-its-rhythm-back/",
  },
  {
    id: 72,
    title: "Curiosity wheel damage: The problem and solutions (Aug 2014)",
    publisher: "The Planetary Society",
    href: "https://www.planetary.org/articles/08190630-curiosity-wheel-damage",
  },
  {
    id: 73,
    title: "An Algorithm Helps Protect Mars Curiosity's Wheels (Jun 2017)",
    publisher: "NASA JPL",
    href: "https://www.jpl.nasa.gov/news/an-algorithm-helps-protect-mars-curiositys-wheels/",
  },
  {
    id: 74,
    title: "Curiosity Team Upgrades Software, Checks Wheel Wear (Dec 2013)",
    publisher: "NASA JPL",
    href: "https://www.jpl.nasa.gov/news/curiosity-team-upgrades-software-checks-wheel-wear/",
  },
];
