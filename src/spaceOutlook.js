// "2027 and beyond" section of the /space page: December 2026 news, the 2027 calendar and the longer view.
// Plain data only. `flying: true` means the spacecraft has already launched, so its date is set by its orbit
// and is much firmer than a launch target. Refs 135 onwards are listed at the bottom of this file.

export const outlook = {
  label: "2027 and beyond",
  title: "What is planned next, and how firm the dates are.",
  intro:
    "2027 is mostly a rehearsal year: new Moon landers, rockets and capsules get tested before people rely on " +
    "them. Several robots already in space also reach their targets. The big landings and launches are lined up " +
    "for 2028 to 2031.",
  legend: [
    { flying: true, text: "already in space, so the date follows its orbit and rarely moves much" },
    { flying: false, text: "still has to launch or be tested, so expect some of these dates to slip" },
  ],
  newsTitle: "What happened in December 2026",
  news: [
    {
      when: "5 Dec",
      title: "China touches a quasi-moon",
      body:
        "Tianwen-2 made a touch-and-go landing on asteroid Kamo'oalewa and collected material. A second attempt, " +
        "anchoring to the surface, is planned.",
      refs: [135],
    },
    {
      when: "7 Dec",
      title: "Roman's first images, Odyssey's last command",
      body:
        "NASA showed the first pictures from the Nancy Grace Roman Space Telescope, launched on 30 August. The same " +
        "day it ended Mars Odyssey's mission after 25 years, with the orbiter almost out of fuel.",
      refs: [136, 137],
    },
    {
      when: "9 Dec",
      title: "Perseverance gets its radio back",
      body:
        "The rover returned to normal use of its main radio. Science had already restarted on 1 December, after a " +
        "month's pause.",
      refs: [138],
    },
    {
      when: "9 Dec",
      title: "Two orbiters part ways at Mercury",
      body:
        "BepiColombo, which reached Mercury on 21 November, released Japan's Mio orbiter from Europe's MPO.",
      refs: [139],
    },
    {
      when: "21–22 Dec",
      title: "Starship is caught twice",
      body:
        "On Flight 16 the launch tower caught the booster, then caught the ship 22.5 hours later. It was the first " +
        "time every stage of an orbital rocket was recovered.",
      refs: [140],
    },
    {
      when: "28 Dec",
      title: "Artemis III's rocket heads to the pad",
      body:
        "The SLS core stage and boosters started rolling to Launch Pad 39B for a fuelling test, without the Orion " +
        "capsule or upper stage.",
      refs: [141],
    },
  ],
  yearTitle: "The 2027 calendar",
  year: [
    {
      when: "6 Jan",
      title: "Artemis III fuelling test",
      body: "NASA plans to fill the core stage and count down to about 30 seconds before launch, checking for hydrogen leaks.",
      refs: [142, 143],
    },
    {
      when: "Feb or later",
      title: "Gaganyaan-1, India's uncrewed test",
      body: "ISRO moved this flight from December 2026 to allow more testing. It is the first of three planned uncrewed flights.",
      refs: [144, 145],
    },
    {
      when: "Jan–Mar",
      title: "Haven-1, a private space station",
      body: "The US company Vast aims to launch a small station on a Falcon 9, with a crew visiting later.",
      refs: [146],
    },
    {
      when: "April",
      flying: true,
      title: "BepiColombo starts science at Mercury",
      body: "Two orbiters, one European and one Japanese, study the planet and its magnetic field together.",
      refs: [139],
    },
    {
      when: "April",
      title: "Plato looks for Earth-like planets",
      body: "ESA's telescope is due to launch on an Ariane 6. Its 26 cameras will watch Sun-like stars for planets crossing in front.",
      refs: [147, 148],
    },
    {
      when: "Mid-2027",
      title: "Artemis III, with four astronauts",
      body:
        "A two-week flight in Earth orbit, not a Moon landing. Orion will practise docking with test versions of " +
        "the Blue Origin and SpaceX Moon landers. NASA's own pages say only \"2027\".",
      refs: [90, 141, 149],
    },
    {
      when: "Aug and Sep",
      flying: true,
      title: "Lucy meets its first Trojan asteroids",
      body: "NASA's Lucy flies past Eurybates in mid-August and Polymele in mid-September. Both share Jupiter's orbit.",
      refs: [148, 150],
    },
    {
      when: "7 and 9 Sep",
      flying: true,
      title: "ESCAPADE's twins reach Mars",
      body: "Two small NASA orbiters will study how the solar wind strips away the Martian atmosphere. Science starts in 2028.",
      refs: [151],
    },
    {
      when: "Jul–Dec",
      flying: true,
      title: "Japan's MMX arrives at Mars",
      body: "It enters Mars orbit to study the moons Phobos and Deimos before landing on Phobos.",
      refs: [18],
    },
    {
      when: "Late Nov",
      flying: true,
      title: "Asteroid samples land in China",
      body: "Tianwen-2's capsule is due to come down in Inner Mongolia, while the main spacecraft heads for a comet.",
      refs: [14, 135],
    },
  ],
  undatedTitle: "Also planned for 2027, with no firm date",
  undated: [
    {
      title: "Chang'e-7 to the lunar south pole",
      body: "Missed its August 2026 launch window. It carries an orbiter, a lander, a rover and a hopper to look for water ice.",
      refs: [148, 152],
    },
    {
      title: "Blue Moon Mark 1",
      body: "Blue Origin's cargo lander is due to try a landing near the south pole, a step towards its crewed version.",
      refs: [148],
    },
    {
      title: "China's crewed Moon hardware",
      body: "Uncrewed first flights of the Long March 10 rocket, the Mengzhou capsule and the Lanyue lander.",
      refs: [153],
    },
    {
      title: "Starship refuelling in orbit",
      body: "SpaceX must show it can move propellant between two ships before its lander can reach the Moon.",
      refs: [4],
    },
  ],
  beyondTitle: "2028 and beyond",
  beyond: [
    {
      year: "2028",
      theme: "People and the Moon",
      items: [
        { text: "Artemis IV: NASA's first crewed Moon landing since 1972, targeted for early 2028. Artemis V would follow late in the year.", refs: [2, 90] },
        { text: "Gaganyaan's first crewed flight, on an Indian rocket.", refs: [145] },
        { text: "Chandrayaan-4 to bring back lunar samples, and the first module of India's space station.", refs: [154, 155] },
        { text: "Chang'e-8 to test using lunar soil as a building material.", refs: [156] },
      ],
    },
    {
      year: "2028",
      theme: "Robots and satellites",
      items: [
        { text: "Dragonfly, a nuclear-powered rotorcraft, leaves for Saturn's moon Titan in July at the earliest.", refs: [157] },
        { text: "Europe's Rosalind Franklin rover launches on a Falcon Heavy late in the year.", refs: [158, 159] },
        { text: "China's Tianwen-3 sets off around December to bring back Mars samples.", refs: [14, 160] },
        { text: "NASA's SR-1 Freedom, a reactor-powered spacecraft, aims for December with three Mars helicopters aboard.", refs: [161, 162] },
        { text: "Malaysia's national remote sensing satellite is due to start work.", refs: [41] },
      ],
    },
    {
      year: "2029",
      theme: "Apophis flies past",
      items: [
        { text: "On 13 April the 340 m asteroid Apophis passes about 32,000 km from Earth, visible without a telescope from the Eastern Hemisphere. NASA says there is no risk of impact for at least 100 years.", refs: [163] },
        { text: "Europe's Ramses, launching in spring 2028, should be alongside to watch.", refs: [164] },
        { text: "The IDEFIX rover lands on Phobos.", refs: [18] },
        { text: "Malaysia's target year for a rocket launch pad.", refs: [42] },
      ],
    },
    {
      year: "2030",
      theme: "Arrivals and a farewell",
      items: [
        { text: "Europa Clipper reaches Jupiter in April to check whether the moon Europa could support life.", refs: [165], flying: true },
        { text: "China's target for landing its first astronauts on the Moon is by 2030.", refs: [153, 156] },
        { text: "Rosalind Franklin lands on Mars and drills up to 2 m down.", refs: [16, 159] },
        { text: "The International Space Station is due to retire at the end of the year.", refs: [166] },
      ],
    },
    {
      year: "2031",
      theme: "Samples come home",
      items: [
        { text: "Japan's MMX brings back the first material from Phobos.", refs: [18] },
        { text: "Tianwen-3's Mars rocks could reach Earth.", refs: [160] },
        { text: "Europe's Juice reaches Jupiter in July.", refs: [167], flying: true },
        { text: "China and Russia plan to start building a research station at the lunar south pole.", refs: [156] },
      ],
    },
    {
      year: "2034–35",
      theme: "The far targets",
      items: [
        { text: "Dragonfly arrives at Titan in late 2034.", refs: [157] },
        { text: "Juice enters orbit around Ganymede in December 2034.", refs: [167], flying: true },
        { text: "India aims to finish its five-module space station by 2035.", refs: [154, 155] },
        { text: "Tianwen-2 reaches comet 311P in January 2035.", refs: [14], flying: true },
      ],
    },
  ],
  baseNote:
    "The longer goal is to stay. In March 2026 NASA set out a Moon base built in three phases over about ten years, " +
    "at roughly $10 billion a phase, after dropping the Lunar Gateway station. It depends on landers that have not " +
    "flown yet and on budgets that Congress sets each year.",
  baseRefs: [161, 2],
};

const ref = (id, title, publisher, href) => ({ id, title, publisher, href });

export const outlookReferences = [
  ref(135, "Tianwen-2 has collected a sample from the asteroid Kamo'oalewa (Dec 2026)", "The Planetary Society", "https://www.planetary.org/articles/tianwen-2-has-collected-asteroid-samples-from-kamooalewa"),
  ref(136, "NASA's Roman Space Telescope Reveals Its First Views of Universe (Dec 2026)", "Sci.News", "https://www.sci.news/astronomy/first-roman-images-15248.html"),
  ref(137, "NASA's 2001 Mars Odyssey Ceases Operations, Perseverance Returns to Science (8 Dec 2026)", "NASA Science", "https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/"),
  ref(138, "NASA's Perseverance Returns to Normal Radio Operations (11 Dec 2026)", "NASA Science", "https://science.nasa.gov/blogs/mars/2026/12/11/nasas-perseverance-returns-to-normal-radio-operations/"),
  ref(139, "BepiColombo: two spacecraft successfully separate at Mercury (Dec 2026)", "DLR", "https://www.dlr.de/en/latest/news/2026/bepicolombo-two-spacecraft-successfully-separate-at-mercury"),
  ref(140, "Starship flight 16", "Wikipedia", "https://en.wikipedia.org/wiki/Starship_flight_16"),
  ref(141, "Artemis III SLS Short Stack Rolls to Pad for Tanking Test (28 Dec 2026)", "NASA", "https://www.nasa.gov/blogs/missions/2026/12/28/artemis-iii-sls-short-stack-rolls-to-pad-for-tanking-test/"),
  ref(142, "NASA Invites Media to Artemis III Short Stack Tanking Test (9 Dec 2026)", "NASA", "https://www.nasa.gov/news-release/nasa-invites-media-to-artemis-iii-short-stack-tanking-test/"),
  ref(143, "Artemis III", "Wikipedia", "https://en.wikipedia.org/wiki/Artemis_III"),
  ref(144, "Gaganyaan-1", "Wikipedia", "https://en.wikipedia.org/wiki/Gaganyaan-1"),
  ref(145, "Gaganyaan-4 (first crewed flight; cites the government's 23 Dec 2026 reply to parliament)", "Wikipedia", "https://en.wikipedia.org/wiki/Gaganyaan-4"),
  ref(146, "Haven-1", "Wikipedia", "https://en.wikipedia.org/wiki/Haven-1"),
  ref(147, "Plato", "ESA", "https://www.esa.int/missions/about-us/directorates/science/plato"),
  ref(148, "Which 10 Space Missions Should the World Watch in 2027? (19 Dec 2026)", "New Space Economy", "https://newspaceeconomy.ca/2026/12/19/which-10-space-missions-should-the-world-watch-in-2027/"),
  ref(149, "NASA prepares to roll out Artemis III vehicle to launch pad for tests (14 Dec 2026)", "FlightGlobal", "https://www.flightglobal.com/aerospace/2026/12/nasa-prepares-to-roll-out-artemis-iii-vehicle-to-launch-pad/"),
  ref(150, "Lucy (spacecraft)", "Wikipedia", "https://en.wikipedia.org/wiki/Lucy_(spacecraft)"),
  ref(151, "NASA's ESCAPADE Completes Powered Earth Flybys, Now En Route to Mars (Nov 2026)", "NASA Science", "https://science.nasa.gov/science-research/heliophysics/nasas-escapade-completes-powered-earth-flybys-now-en-route-to-mars/"),
  ref(152, "Chang'e 7", "Wikipedia", "https://en.wikipedia.org/wiki/Chang%27e_7"),
  ref(153, "China's Crewed Lunar Program: Facts, Timeline, and Status (Dec 2026)", "Azmth", "https://azmth.space/moon/missions/china-crewed-lunar-program"),
  ref(154, "ISRO to triple spacecraft output, launch Chandrayaan-4 in 2028 (16 Nov 2025)", "Deccan Herald", "https://www.deccanherald.com/india/isro-to-triple-spacecraft-output-launch-chandrayaan-4-in-2028-chairman-v-narayanan-3799777"),
  ref(155, "Bharatiya Antariksh Station", "Wikipedia", "https://en.wikipedia.org/wiki/Bharatiya_Antariksh_Station"),
  ref(156, "Chinese Lunar Exploration Program", "Wikipedia", "https://en.wikipedia.org/wiki/Chinese_Lunar_Exploration_Program"),
  ref(157, "Dragonfly", "NASA Science", "https://science.nasa.gov/mission/dragonfly/"),
  ref(158, "ESA's Mars Rover to Launch Aboard SpaceX Falcon Heavy in 2028 (17 Apr 2026)", "European Spaceflight", "https://europeanspaceflight.com/esas-mars-rover-to-launch-aboard-spacex-falcon-heavy-in-2028/"),
  ref(159, "Rosalind Franklin (rover)", "Wikipedia", "https://en.wikipedia.org/wiki/Rosalind_Franklin_(rover)"),
  ref(160, "Tianwen-3", "Wikipedia", "https://en.wikipedia.org/wiki/Tianwen-3"),
  ref(161, "NASA Rolls Out New Moon Plan (Mar 2026)", "SpacePolicyOnline", "https://spacepolicyonline.com/news/nasa-rolls-out-new-moon-plan/"),
  ref(162, "Space Reactor-1 Freedom", "Wikipedia", "https://en.wikipedia.org/wiki/Space_Reactor%E2%80%911_Freedom"),
  ref(163, "Apophis Facts", "NASA Science", "https://science.nasa.gov/solar-system/asteroids/apophis-facts/"),
  ref(164, "Ramses (spacecraft)", "Wikipedia", "https://en.wikipedia.org/wiki/Ramses_(spacecraft)"),
  ref(165, "Europa Clipper mission timeline", "NASA Science", "https://science.nasa.gov/mission/europa-clipper/mission-timeline"),
  ref(166, "International Space Station", "Wikipedia", "https://en.wikipedia.org/wiki/International_Space_Station"),
  ref(167, "Juice mission overview", "ESA", "https://cosmos.esa.int/web/juice/mission"),
  ref(168, "Hera's asteroids glimpsed in alignment (11 Dec 2026)", "ESA", "https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-s-asteroids-glimpsed-in-alignment"),
  ref(169, "BepiColombo arrives at Mercury (Nov 2026)", "DLR", "https://www.dlr.de/en/latest/news/2026/bepicolombo-arrives-at-mercury-next-the-two-orbiters-separate"),
];
