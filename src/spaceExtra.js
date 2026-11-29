// More content for the /space page: rover power, Mangalyaan, Malaysia, budgets, impact, films.
// Reference ids continue from spaceReferences in spaceData.js (1 to 22).

export const roverPower = {
  label: "how rovers get power",
  title: "Sunlight or plutonium: why the big rovers went nuclear.",
  intro:
    "Every rover needs electricity to drive, think, talk to Earth and, above all, to stay warm: Mars nights fall " +
    "far below freezing. There are two ways to get it. Solar panels are light and simple but weaken with dust, " +
    "winter and distance from the Sun. A radioisotope generator turns the heat of decaying plutonium into a " +
    "small, steady current, day and night, for over a decade.",
  rows: [
    { name: "Sojourner", source: "solar", mass: 11.5, power: "about 13 W solar, plus a non-rechargeable battery", refs: [23] },
    { name: "Spirit / Opportunity", source: "solar", mass: 185, power: "about 140 W solar at the start; two Li-ion batteries", refs: [24] },
    { name: "Curiosity", source: "nuclear", mass: 899, power: "MMRTG, about 110 W around the clock", refs: [25, 26] },
    { name: "Zhurong", source: "solar", mass: 240, power: "four 'butterfly' solar panels; wax-like heat store", refs: [27] },
    { name: "Perseverance", source: "nuclear", mass: 1025, power: "MMRTG, about 110 W around the clock", refs: [25, 26] },
    { name: "Rosalind Franklin", source: "solar", mass: 310, power: "solar, about 1,200 Wh per day", refs: [28] },
    { name: "IDEFIX", source: "solar", mass: 25, power: "solar, at least 60 Wh per Phobos day", refs: [29] },
  ],
  solar: {
    title: "Solar: light, simple, at the mercy of dust",
    points: [
      "Panels turn sunlight into electricity during the day and charge batteries for the night.",
      "Mars gets less than half the sunlight Earth does, and dust settles on the panels. Spirit and Opportunity " +
        "started near 140 W and were expected to drop to about 50 W in 90 days.",
      "Gusts of wind sometimes blew the panels clean, which is a big reason Opportunity lasted almost 15 years.",
      "A dust storm ended Opportunity in 2018, and dust on Zhurong's panels stopped it waking up after winter in 2022.",
    ],
    refs: [20, 24, 27],
  },
  nuclear: {
    title: "Nuclear (MMRTG): heavy, steady, keeps the rover warm",
    points: [
      "4.8 kg of plutonium-238 dioxide decays and gives off about 2,000 W of heat. It is not a reactor: nothing " +
        "is split or controlled, the fuel simply stays hot.",
      "Thermocouples join two different materials. The hot side faces the fuel and the cold side faces the Martian " +
        "air, and that temperature difference makes a voltage (the Seebeck effect). About 6% of the heat becomes " +
        "around 110 W of electricity.",
      "Spare heat is piped round the rover to keep instruments warm, and batteries cover short peaks of up to 900 W.",
      "It works at night, in winter, through dust storms and at any latitude, which a 900 kg lab needs. Output drops " +
        "a few percent a year, over a design life of at least 14 years.",
    ],
    refs: [25, 26],
  },
  heaters:
    "Even solar rovers often carry radioisotope heater units: a pencil-eraser-sized pellet of plutonium-238 that " +
    "gives about 1 W of heat and no electricity. Sojourner had 3, Spirit and Opportunity 8 each. Zhurong used " +
    "n-undecane instead, a substance that melts by day and releases heat as it freezes at night.",
  heatersRefs: [30, 27],
};

export const mangalyaan = {
  label: "india's mars orbiter mission",
  title: "How ISRO reached Mars on the first try, on a small rocket.",
  intro:
    "Mangalyaan, the Mars Orbiter Mission (MOM), launched on 5 November 2013 and entered Mars orbit on 24 " +
    "September 2014. India became the first Asian nation to reach Mars orbit, and ISRO the fourth agency to do " +
    "it, after the Soviet programme, NASA and ESA.",
  steps: [
    {
      title: "Use the rocket you have",
      body:
        "India's bigger GSLV rocket had failed twice in 2010, and waiting would have cost at least three years. ISRO " +
        "used the smaller PSLV-XL, which could not throw the 1,337 kg probe straight to Mars.",
    },
    {
      title: "Climb in steps",
      body:
        "The PSLV put MOM into a long, oval Earth orbit. Six engine burns, each fired at the lowest point of the " +
        "orbit where it does the most good, stretched the orbit further and further out.",
    },
    {
      title: "Leave Earth",
      body:
        "A seventh burn on 30 November 2013 sent MOM on a 298-day path to Mars, timed so Mars would be there " +
        "when the probe arrived.",
    },
    {
      title: "Wake the engine",
      body:
        "After about 300 days asleep, the 440 N main engine was test-fired for about 4 seconds on 22 September " +
        "2014, two days before arrival, to check it still worked.",
    },
    {
      title: "Brake into orbit",
      body:
        "On 24 September 2014 the engine fired again to slow MOM so Mars's gravity captured it. Five instruments, " +
        "including a methane sensor and a colour camera, then studied the planet.",
    },
  ],
  facts: [
    { value: "₹450 crore", label: "about US$73 million, the cheapest Mars mission so far" },
    { value: "6 months", label: "design life; it worked for almost 8 years" },
    { value: "2022", label: "contact lost after a long eclipse drained its power" },
  ],
  after:
    "ISRO declared MOM dead in October 2022, after an eclipse it was never designed for. A follow-on, the Mars " +
    "Lander Mission (Mangalyaan-2), is being planned. The story inspired the 2019 Hindi film Mission Mangal.",
  refs: [31, 32],
};

export const malaysia = {
  label: "malaysia in space",
  title: "MYSA: Malaysia's space agency.",
  intro:
    "The Malaysian Space Agency (MYSA) was formed in February 2019 by merging the national space agency " +
    "(ANGKASA) and the remote sensing agency (MRSA), under the Ministry of Science, Technology and Innovation " +
    "(MOSTI). Its main work is satellite data for food security, disasters and climate.",
  timeline: [
    { year: "1996", text: "MEASAT-1, Malaysia's first satellite, a communications satellite.", refs: [33] },
    { year: "2000", text: "TiungSAT-1, the first Malaysian remote-sensing satellite, built with Surrey Satellite Technology.", refs: [34] },
    { year: "2007", text: "Sheikh Muszaphar Shukor becomes the first Malaysian in space, spending about 10 days on the ISS.", refs: [35] },
    { year: "2009", text: "RazakSAT launches, but a pointing fault left its images about 37 km off target.", refs: [36] },
    { year: "2019", text: "MYSA is formed from ANGKASA and MRSA.", refs: [37] },
    { year: "2025", text: "The Malaysian Space Board Act 2022 (Act 834) takes full effect: building, launching and registering space objects now need licences.", refs: [38, 39] },
    { year: "2025", text: "UzmaSAT launches, Malaysia's 13th satellite. UiTMSAT-2 rides to the ISS on Japan's H3.", refs: [39, 40] },
    { year: "2028", text: "Target for the National Remote Sensing Satellite programme to start operating.", refs: [41] },
    { year: "2029", text: "Target for Southeast Asia's first rocket launch pad. Pahang, Sabah and Sarawak are being studied.", refs: [42] },
  ],
  goals:
    "Malaysia's 2030 plans (National Space Policy, Space Exploration Action Plan MSE2030 and Space Industry " +
    "Strategic Plan) aim for the space sector to reach at least 1% of GDP and 5,000 space experts by 2030.",
  goalsRefs: [43, 44],
};

// Budgets. Each series keeps its own currency, so the charts never mix units.
export const budgets = {
  label: "money",
  title: "How much each agency spends, and where it is heading.",
  intro:
    "Budgets are hard to compare: fiscal years start in different months, China publishes no figure, and " +
    "exchange rates move. The comparison below uses the latest year for each, converted to US dollars, and the " +
    "trend charts keep each agency's own currency.",
  latest: [
    { name: "NASA (US)", usd: 24.4, label: "$24.4B", note: "FY2026 enacted", refs: [45] },
    { name: "China (estimate)", usd: 19, label: "about $19B", note: "2024, Euroconsult estimate", refs: [46] },
    { name: "ESA (Europe)", usd: 9.77, label: "$9.8B", note: "2026, €8.26B", refs: [47] },
    { name: "Japan (all government)", usd: 7.0, label: "about $7.0B", note: "FY2026, ¥1.04 trillion at ¥150/$ (our conversion)", refs: [48] },
    { name: "ISRO (India)", usd: 1.4, label: "about $1.4B", note: "2026-27 budget estimate, ₹13,706 crore", refs: [49, 50] },
    { name: "MYSA (Malaysia)", usd: 0.0018, label: "no total published", note: "Budget 2027 gives MYSA RM7.5M for AI and computing", refs: [51] },
  ],
  trends: [
    {
      name: "NASA",
      unit: "US$ billion",
      refs: [45],
      rows: [
        { year: "FY20", value: 22.63 },
        { year: "FY21", value: 23.27 },
        { year: "FY22", value: 24.04 },
        { year: "FY23", value: 25.38 },
        { year: "FY24", value: 24.88 },
        { year: "FY25", value: 24.88 },
        { year: "FY26", value: 24.44 },
        { year: "FY27", value: 18.8, projected: true, note: "White House request: about 23% cut (our calculation)" },
      ],
    },
    {
      name: "ESA",
      unit: "€ billion",
      refs: [47, 52],
      rows: [
        { year: "2020", value: 6.68 },
        { year: "2021", value: 6.49 },
        { year: "2022", value: 7.15 },
        { year: "2023", value: 7.46 },
        { year: "2024", value: 7.79 },
        { year: "2025", value: 7.68 },
        { year: "2026", value: 8.26 },
      ],
    },
    {
      name: "ISRO",
      unit: "₹ thousand crore",
      refs: [49, 50],
      rows: [
        { year: "22-23", value: 10.16, note: "actual" },
        { year: "23-24", value: 11.07, note: "revised" },
        { year: "24-25", value: 13.04, note: "budget" },
        { year: "25-26", value: 12.45, note: "revised" },
        { year: "26-27", value: 13.71, projected: true, note: "budget estimate" },
      ],
    },
  ],
  outlook: [
    { text: "NASA's FY2027 request asks for a 23% overall cut and 47% less for science, but more for Artemis. Congress rejected a similar cut for FY2026.", refs: [45] },
    { text: "ESA's members pledged a record €22.3B in November 2025, mostly for 2026 to 2028.", refs: [52] },
    { text: "Japan's FY2027 space request is ¥1.08 trillion, and JAXA has a ¥1 trillion, 10-year Space Strategy Fund.", refs: [48, 53] },
    { text: "Governments spent $137.4B on space in 2025. Novaspace expects budgets to rise sharply from 2026 and peak around 2028 to 2029.", refs: [54] },
  ],
};

export const impact = {
  label: "why it matters on earth",
  title: "What space exploration has given everyone else.",
  stats: [
    { value: "$686B", label: "Global space economy in 2025, 79% of it commercial", refs: [55] },
    { value: "$75.6B", label: "US economic output from NASA in FY2023, supporting 304,803 jobs", refs: [56] },
    { value: "80%+", label: "Share of weather-model data that comes from polar-orbiting satellites", refs: [57] },
    { value: "2,000+", label: "NASA technologies documented as spinoffs since 1976", refs: [58] },
  ],
  items: [
    {
      title: "The camera in your phone",
      body:
        "CMOS image sensors were developed at NASA's Jet Propulsion Laboratory to make cameras small enough for " +
        "spacecraft. They are now in almost every phone and webcam.",
      refs: [58],
    },
    {
      title: "Weather forecasts and disaster warnings",
      body:
        "Satellites supply most of the data behind modern forecasts, worth over $30B a year in the US alone, and " +
        "track wildfires, floods, hurricanes and crop health.",
      refs: [57, 59],
    },
    {
      title: "Navigation and timing",
      body:
        "GPS satellites about 20,200 km up give free positioning to anyone, and their 10-nanosecond timing keeps " +
        "phone networks, power grids and banks in step.",
      refs: [60],
    },
    {
      title: "Everyday spinoffs",
      body:
        "Memory foam, scratch-resistant lens coatings, infrared ear thermometers and water recycling systems all " +
        "came out of NASA work. Tang, Teflon and Velcro, often credited to NASA, were not.",
      refs: [58, 61],
    },
    {
      title: "Climate science",
      body:
        "Earth-observing satellites measure sea level, ice, temperature and greenhouse gases over the whole planet. " +
        "Over 8.3 million users downloaded NASA Earth data in FY2024.",
      refs: [59],
    },
    {
      title: "Inspiration and skills",
      body:
        "About 28,000 students entered the contest to name Perseverance, and Malaysia's plan aims for 5,000 space " +
        "experts by 2030. Missions pull young people into science and engineering.",
      refs: [62, 43],
    },
  ],
};

export const films = {
  label: "watch",
  title: "Films, documentaries and series about space exploration.",
  intro: "A mix of true stories, documentaries and fiction inspired by real missions. Fiction is marked as fiction.",
  groups: [
    {
      name: "Documentaries",
      items: [
        { title: "Good Night Oppy", year: 2022, by: "Ryan White", about: "The Opportunity rover's almost 15 years on Mars.", href: "https://en.wikipedia.org/wiki/Good_Night_Oppy" },
        { title: "Apollo 11", year: 2019, by: "Todd Douglas Miller", about: "The first Moon landing told only through archive footage.", href: "https://en.wikipedia.org/wiki/Apollo_11_(2019_film)" },
        { title: "The Farthest", year: 2017, by: "Emer Reynolds", about: "The Voyager probes, told by the people who built them.", href: "https://en.wikipedia.org/wiki/The_Farthest" },
        { title: "Return to Space", year: 2022, by: "Jimmy Chin, Elizabeth Chai Vasarhelyi", about: "SpaceX's effort to fly NASA astronauts again.", href: "https://en.wikipedia.org/wiki/Return_to_Space" },
        { title: "Cosmos: A Spacetime Odyssey", year: 2014, by: "Fox / National Geographic", about: "Neil deGrasse Tyson on how big discoveries were made.", href: "https://en.wikipedia.org/wiki/Cosmos:_A_Spacetime_Odyssey" },
      ],
    },
    {
      name: "Based on true stories",
      items: [
        { title: "Mission Mangal", year: 2019, by: "Jagan Shakti", about: "A dramatised story of the ISRO team behind Mangalyaan.", href: "https://en.wikipedia.org/wiki/Mission_Mangal" },
        { title: "Rocketry: The Nambi Effect", year: 2022, by: "R. Madhavan", about: "ISRO scientist Nambi Narayanan, falsely accused and later cleared.", href: "https://en.wikipedia.org/wiki/Rocketry:_The_Nambi_Effect" },
        { title: "Hidden Figures", year: 2016, by: "Theodore Melfi", about: "Three Black women mathematicians at NASA in the Space Race.", href: "https://en.wikipedia.org/wiki/Hidden_Figures" },
        { title: "Apollo 13", year: 1995, by: "Ron Howard", about: "The 1970 Moon mission that nearly ended in disaster.", href: "https://en.wikipedia.org/wiki/Apollo_13_(film)" },
        { title: "First Man", year: 2018, by: "Damien Chazelle", about: "Neil Armstrong's road to the Moon.", href: "https://en.wikipedia.org/wiki/First_Man_(film)" },
        { title: "The Right Stuff", year: 1983, by: "Philip Kaufman", about: "Test pilots and the Mercury Seven astronauts.", href: "https://en.wikipedia.org/wiki/The_Right_Stuff_(film)" },
      ],
    },
    {
      name: "Fiction inspired by real exploration",
      items: [
        { title: "The Martian", year: 2015, by: "Ridley Scott", about: "An astronaut stranded on Mars uses science to survive.", href: "https://en.wikipedia.org/wiki/The_Martian_(film)" },
        { title: "Interstellar", year: 2014, by: "Christopher Nolan", about: "Astronauts search for a new home through a wormhole.", href: "https://en.wikipedia.org/wiki/Interstellar_(film)" },
        { title: "Gravity", year: 2013, by: "Alfonso Cuarón", about: "Two astronauts stranded in orbit after a debris strike.", href: "https://en.wikipedia.org/wiki/Gravity_(2013_film)" },
        { title: "Project Hail Mary", year: 2026, by: "Phil Lord, Christopher Miller", about: "A teacher wakes on a spacecraft sent to save the Sun.", href: "https://en.wikipedia.org/wiki/Project_Hail_Mary_(film)" },
        { title: "Mars (series)", year: 2016, by: "National Geographic", about: "A fictional 2033 Mars landing mixed with real expert interviews.", href: "https://en.wikipedia.org/wiki/Mars_(2016_TV_series)" },
        { title: "For All Mankind (series)", year: 2019, by: "Apple TV", about: "Alternate history where the space race never ended.", href: "https://en.wikipedia.org/wiki/For_All_Mankind_(TV_series)" },
      ],
    },
  ],
};

export const extraReferences = [
  { id: 23, title: "Sojourner (rover)", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Sojourner_(rover)" },
  { id: 24, title: "Mars Exploration Rover", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Mars_Exploration_Rover" },
  { id: 25, title: "Mars 2020 press kit: Power", publisher: "NASA JPL", href: "https://www.jpl.nasa.gov/news/press_kits/mars_2020/launch/mission/spacecraft/power/" },
  { id: 26, title: "MMRTG fact sheet", publisher: "NASA", href: "https://science.nasa.gov/wp-content/uploads/2024/02/mmrtg-factsheet-updated-5-18-20-1.pdf" },
  { id: 27, title: "Zhurong (rover)", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Zhurong_(rover)" },
  { id: 28, title: "Rosalind Franklin (rover)", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Rosalind_Franklin_(rover)" },
  { id: 29, title: "MMX and IDEFIX: facts and figures", publisher: "DLR", href: "https://www.dlr.de/en/research-and-transfer/projects-and-missions/mmx/facts-and-figures" },
  { id: 30, title: "Radioisotope heater units", publisher: "NASA Science", href: "https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/thermal-radioisotope-heater-units" },
  { id: 31, title: "Mars Orbiter Mission", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Mars_Orbiter_Mission" },
  { id: 32, title: "Mars Orbiter Mission FAQ", publisher: "ISRO", href: "https://www.isro.gov.in/ISRO_EN/FAQ_MarsOrbiterMission.html" },
  { id: 33, title: "MEASAT Satellite Systems", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/MEASAT_Satellite_Systems" },
  { id: 34, title: "TiungSAT-1", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/TiungSAT-1" },
  { id: 35, title: "Sheikh Muszaphar Shukor", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Sheikh_Muszaphar_Shukor" },
  { id: 36, title: "RazakSAT", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/RazakSAT" },
  { id: 37, title: "Malaysian Space Agency", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Malaysian_Space_Agency" },
  { id: 38, title: "Malaysian Space Board Act 2022 to regulate country's space activities (Feb 2022)", publisher: "The Edge Markets via MOSTI", href: "https://www.mosti.gov.my//wp-content/uploads/repository/keratan_akhbar/2022/02 - Februari 2022/09.02.2022_THE EDGE MARKET_MOSTI_Malaysian Space Board Act 2022 to regulate country's space, space-related activities.pdf" },
  { id: 39, title: "National remote sensing satellite to be ready within three years (13 Feb 2025)", publisher: "The Star", href: "https://www.thestar.com.my/news/nation/2025/02/13/national-remote-sensing-satellite-to-be-ready-within-three-years-says-chang" },
  { id: 40, title: "UiTMSAT-2 reaches ISS (27 Oct 2025)", publisher: "Malay Mail", href: "https://www.malaymail.com/news/malaysia/2025/10/27/uitmsat-2-reaches-iss-uitm-launches-second-nanosatellite-from-japan/196071" },
  { id: 41, title: "Malaysia's national remote sensing satellite set to launch in 2028 (18 Feb 2025)", publisher: "The Vibes", href: "https://www.thevibes.com/index.php/articles/news/105052/malaysias-national-remote-sensing-satellite-set-to-launch-in-2028-minister-says" },
  { id: 42, title: "Sabah plans for Lahad Datu to be satellite rocket launch centre (17 Apr 2026)", publisher: "Lowyat.NET", href: "https://www.lowyat.net/2026/390000/sabah-plans-for-lahad-datu-to-be-satellite-rocket-launch-centre/" },
  { id: 43, title: "Malaysia space sector targets (25 Jun 2026)", publisher: "Bernama", href: "https://www.bernama.com/en/general/news.php?id=2573166" },
  { id: 44, title: "Malaysia Space-X 2030 to drive space sector", publisher: "The Sun", href: "https://www.thesundaily.my/home/malaysia-space-x-2030-to-drive-space-sector-mosti-FY8652016" },
  { id: 45, title: "Budget of NASA", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/Budget_of_NASA" },
  { id: 46, title: "Government spending on space programs, leading countries (Euroconsult data, Jan 2025)", publisher: "Statista", href: "https://www.statista.com/statistics/745717/global-governmental-spending-on-space-programs-leading-countries/" },
  { id: 47, title: "European Space Agency (budget history)", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/European_Space_Agency" },
  { id: 48, title: "Japan space budget overview (FY2025 to FY2027)", publisher: "Cabinet Office, Japan", href: "https://www8.cao.go.jp/space/comittee/dai124/kiso.pdf" },
  { id: 49, title: "Budget 2026: ISRO sees modest funding hike (1 Feb 2026)", publisher: "Business Today", href: "https://www.businesstoday.in/union-budget/news/story/budget-2026-isro-sees-modest-funding-hike-for-2026-27-as-department-of-space-gets-rs-13705-crore-514032-2026-02-01" },
  { id: 50, title: "Department of Space demand for grants 2024-25", publisher: "Government of India", href: "https://indiabudget.gov.in/budget2024-25/doc/eb/dg95.pdf" },
  { id: 51, title: "Budget 2027: MYSA allocation", publisher: "Bernama", href: "https://www.bernama.com/en/news.php?id=2619502" },
  { id: 52, title: "ESA Member States commit to largest contributions at Ministerial (Nov 2025)", publisher: "ESA", href: "https://www.esa.int/Newsroom/Press_Releases/ESA_Member_States_commit_to_largest_contributions_at_Ministerial" },
  { id: 53, title: "Japan's space strategy fund and supplementary budget", publisher: "SpaceNews", href: "https://spacenews.com/?p=354824" },
  { id: 54, title: "Government space budgets 2025", publisher: "Novaspace", href: "https://nova.space/?p=25616" },
  { id: 55, title: "The Space Report: global space economy 2025 (Jul 2026)", publisher: "Space Foundation", href: "https://www.spacefoundation.org/wp-content/uploads/2026/07/SF-GSE-REPORT-2026July-FOR-RELEASE.pdf" },
  { id: 56, title: "New report shows NASA's $75.6 billion boost to US economy (Oct 2024)", publisher: "NASA", href: "https://www.nasa.gov/news-release/new-report-shows-nasas-75-6-billion-boost-to-us-economy" },
  { id: 57, title: "How LEO satellites have changed weather forecasting", publisher: "NOAA NESDIS", href: "https://nesdis.noaa.gov/news/revolutionizing-weather-forecasting-how-leo-satellites-have-changed-the-game" },
  { id: 58, title: "NASA spin-off technologies", publisher: "Wikipedia", href: "https://en.wikipedia.org/wiki/NASA_spin-off_technologies" },
  { id: 59, title: "NASA Earth Science in action", publisher: "NASA Science", href: "https://science.nasa.gov/earth/in-action" },
  { id: 60, title: "What is GPS?", publisher: "NASA", href: "https://www.nasa.gov/general/what-is-gps/" },
  { id: 61, title: "Spinoff FAQ", publisher: "NASA", href: "https://spinoff.nasa.gov/faq" },
  { id: 62, title: "Virginia middle school student names NASA's next Mars rover (Mar 2020)", publisher: "NASA JPL", href: "https://www.jpl.nasa.gov/news/virginia-middle-school-student-earns-honor-of-naming-nasas-next-mars-rover/" },
];

// Extra photos from NASA's Image and Video Library, matched by search at view time.
// NASA's own rovers use NASA photos (no other agency photographed them). Everything else comes from
// Wikimedia Commons with its author and licence shown under the photo.
export const roverPhotos = {
  Sojourner: { query: "Sojourner rover Pathfinder", yearStart: 1997, alt: "NASA's Sojourner rover on Mars" },
  "Spirit / Opportunity": { query: "Mars Exploration Rover artist concept", yearStart: 2003, alt: "Artist's view of a NASA Mars Exploration Rover" },
  Curiosity: { query: "Curiosity rover selfie Mount Sharp", yearStart: 2015, alt: "NASA's Curiosity rover on Mars" },
  Perseverance: { query: "Perseverance selfie", yearStart: 2021, alt: "NASA's Perseverance rover on Mars" },
  Zhurong: {
    commons: "Zhurong rover 3x2 crop.png",
    credit: "CNSA / China News Service (中国新闻网)",
    alt: "China's Zhurong rover on Mars, from a selfie taken with a remote camera",
  },
  "Rosalind Franklin": {
    commons: "Rosalind Franklin rover 2024.jpg",
    credit: "Mike Peel (mikepeel.net)",
    alt: "ESA's Rosalind Franklin rover, photographed in 2024",
  },
  IDEFIX: {
    commons: 'MMX Rover "IDEFIX" side and special wheels.jpg',
    alt: "Side view of the IDEFIX rover showing its special wheels",
  },
};
export const powerPhoto = {
  commons: "Radioisotope thermoelectric generator plutonium pellet.jpg",
  credit: "Deglr6328 (English Wikipedia)",
  caption: "A plutonium-238 fuel pellet glowing red-hot from its own decay heat. This heat is what an RTG turns into electricity.",
  alt: "A small cylinder of plutonium-238 oxide glowing red from its own heat",
};
export const malaysiaPhoto = {
  commons: "Kuala Lumpur mapped at night.jpg",
  caption: "Kuala Lumpur at night, photographed from the International Space Station by ESA astronaut Thomas Pesquet.",
  alt: "The lights of Kuala Lumpur at night seen from orbit",
};
export const momPhoto = {
  commons: "Mars Orbiter Mission Spacecraft.jpg",
  caption: "The Mars Orbiter Mission spacecraft.",
  alt: "ISRO's Mars Orbiter Mission spacecraft with its solar panel and dish antenna",
};
