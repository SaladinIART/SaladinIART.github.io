// Topics brought over from the Salbotics AQI space exploration study guide (checked 29 November 2026):
// early history, rock science, the Mars mission clock, what stays on Mars, Artemis, space logistics, AI in
// operations, China's programme, an agency atlas, what to learn next and a glossary. Plain data only.

export const firstSteps = {
  label: "how it started",
  title: "From Sputnik's beep to a rover on wheels.",
  intro:
    "Every mission on this page builds on a few early answers: how to stay in orbit, how to keep a person alive up there, and which kind of robot to send first.",
  moments: [
    {
      year: "4 Oct 1957",
      title: "Sputnik 1: the first artificial satellite",
      body:
        "The Soviet Union's Sputnik 1 sent out a regular radio beep that people could hear fade and return on each pass, letting them track a machine circling Earth.",
      refs: [75],
    },
    {
      year: "12 Apr 1961",
      title: "Yuri Gagarin: the first person in space",
      body:
        "Vostok 1 carried Gagarin once around Earth in about 108 minutes. A passenger adds three jobs: breathable air and pressure, protection from re-entry heat, and a safe return to the ground.",
      refs: [76],
    },
    {
      year: "1966",
      title: "Surveyor 1 stands on the Moon",
      body:
        "The first US soft landing on the Moon sent back pictures and showed the ground could hold its footpads, helping engineers prepare for Apollo's 1969 crewed landing.",
      refs: [77],
    },
    {
      year: "1976",
      title: "Viking: a laboratory on Mars",
      body: "NASA's Viking landers photographed Mars and scooped soil into instruments within reach of their arms, but could not move.",
      refs: [78],
    },
    {
      year: "1997",
      title: "Sojourner: science on wheels",
      body:
        "Pathfinder released Sojourner, a small six-wheeled rover. Being able to drive to a second rock after seeing the first changed how scientists explore.",
      refs: [79],
    },
  ],
  orbitNote:
    "Why does a satellite stay up? Throw a ball and gravity bends its path to the ground. Go fast enough sideways above most of the air and Earth's surface curves away as fast as you fall. That endless fall is an orbit.",
  orbitRefs: [75],
  missionTypes: [
    { name: "Orbiter", body: "Circles a world, maps wide areas again and again, and can relay signals from the surface." },
    { name: "Lander", body: "Touches down and studies one place closely, or delivers a rover." },
    { name: "Rover", body: "A mobile robot that carries instruments between sites." },
    { name: "Sample return", body: "Collects material and sends it back to laboratories on Earth." },
  ],
};

export const rockScience = {
  title: "What can a rock tell a rover?",
  items: [
    {
      rover: "Opportunity",
      question: "Did water change these rocks?",
      body:
        "At Meridiani Planum from 2004, Opportunity studied rock layers, salts and small mineral spheres nicknamed 'blueberries'. Together they showed that liquid water had once altered the rocks.",
      refs: [80],
    },
    {
      rover: "Curiosity",
      question: "Could microbes have lived here?",
      body:
        "In Gale crater, Curiosity drilled ancient mudstone. Clay minerals and the rock chemistry pointed to a past freshwater lake with ingredients and energy microbes could have used. That is called habitability; finding an organism would take a different test.",
      refs: [81],
    },
    {
      rover: "Perseverance",
      question: "Which samples deserve a closer look?",
      body:
        "In Jezero crater's old lake and river delta, Perseverance examines rocks in fine detail and seals the best cores in tubes. Getting them to an Earth laboratory needs separate spacecraft and a return trip.",
      refs: [82],
    },
  ],
};

export const missionClock = {
  label: "the mars mission clock",
  title: "How long does a Mars mission take?",
  intro: "A Mars mission runs on four very different clocks: years of waiting, months of travel, minutes of landing, and sols of work.",
  stages: [
    {
      title: "Wait for the window",
      time: "every ~26 months",
      body: "Earth and Mars line up for an efficient trip roughly every 26 months. Engineers aim for where Mars will be when the spacecraft arrives.",
      refs: [84],
    },
    {
      title: "Cruise",
      time: "Perseverance: 203 days",
      body: "Perseverance launched on 30 July 2020 and landed on 18 February 2021.",
      refs: [83],
    },
    {
      title: "Entry, descent and landing",
      time: "about 7 minutes",
      body: "Heat shield, parachute and a powered descent stage each slow a different part of the fall.",
      refs: [83, 108],
    },
    {
      title: "Surface work",
      time: "counted in sols",
      body: "A sol is about 24 h 39 min. Opportunity was designed for 90 sols and worked for more than 14 Earth years, driving about 45 km.",
      refs: [80],
    },
  ],
  note:
    "Design life, last contact and the formal end of a mission are three different dates. Opportunity last called home in June 2018; NASA ended recovery attempts in February 2019.",
  noteRefs: [80],
};

export const staysOnMars = {
  label: "what stays on mars",
  title: "Who collects the hardware when a mission ends?",
  items: [
    {
      title: "It stays where it stopped",
      body:
        "A retired rover normally stays where it last parked, and landing leaves hardware behind too. In 2022 the Ingenuity helicopter photographed Perseverance's discarded parachute and backshell, and engineers used the pictures to see how they survived.",
      refs: [86],
    },
    {
      title: "Why not bring it back?",
      body:
        "Recovery would need another mission to find and handle the hardware, then a launch from Mars and a safe return. Teams archive the final images, coordinates and measurements instead. Opportunity lost contact before it could even be sent a final command.",
      refs: [80],
    },
    {
      title: "Protect the next experiment",
      body:
        "Earth microbes on a spacecraft could confuse a later search for life. Planetary protection starts before launch with cleanliness rules, and returning Martian samples raises the opposite question: how to protect Earth while keeping the sample intact.",
      refs: [87],
    },
  ],
};

export const artemis = {
  label: "artemis and the moon",
  title: "What NASA has flown, and what comes next.",
  intro:
    "Artemis is NASA's series of crewed Moon missions. The SLS rocket launches Orion, the crew capsule, which needs life support and a heat shield for the trip home. A separate lander carries astronauts between lunar orbit and the surface. Europe's ESA supplies Orion's service module for propulsion, power and supplies.",
  introRefs: [88, 104],
  steps: [
    { state: "done", name: "Artemis I · 2022", body: "Uncrewed Orion flew around the Moon to test the whole system.", refs: [88] },
    {
      state: "done",
      name: "Artemis II · 2026",
      body: "Four astronauts flew around the Moon and splashed down on 10 April 2026 after about ten days, seeing the far side during the flyby.",
      refs: [89],
    },
    {
      state: "planned",
      name: "Artemis III · target 2027",
      body: "A crewed test in low Earth orbit to rehearse docking with the lunar landers close to home. The rocket began rolling to the pad for a fuelling test on 28 December 2026.",
      refs: [90, 141],
    },
    { state: "planned", name: "Artemis IV · target 2028", body: "The planned crewed landing on the Moon's surface.", refs: [90] },
    { state: "planned", name: "Artemis V · target late 2028", body: "A second crewed landing, and NASA's first step towards a permanent Moon base.", refs: [2] },
  ],
  robots:
    "Robots go first: through Commercial Lunar Payload Services, NASA buys rides for science instruments on private landers. Firefly's Blue Ghost delivered NASA instruments to the Moon in March 2025.",
  robotsRefs: [91],
};

export const logistics = {
  label: "how spacex changed logistics",
  title: "What changes when a rocket stage flies again?",
  items: [
    {
      title: "Reusable boosters",
      body:
        "Falcon 9's first stage lands, is inspected and flies again, spreading its build cost across many flights. Landing uses propellant and the upper stage is still thrown away, so the savings depend on how often a booster flies and how quickly it is turned around.",
      refs: [92],
    },
    {
      title: "Rideshare launches",
      body:
        "On a Transporter mission many satellites share one rocket, so a small team can buy a slot instead of a whole launch. The trade-off is a shared date and starting orbit.",
      refs: [93],
    },
    {
      title: "Cargo both ways",
      body:
        "NASA bought space station deliveries as a service. In 2012 Dragon carried cargo to the ISS and brought experiments back to Earth; Crew Dragon added astronaut flights in 2020.",
      refs: [94, 95],
    },
  ],
  takeaway: "Launch price alone misses the value of frequent departures, cargo space and a way home.",
};

export const aiOps = {
  label: "ai in space operations",
  title: "Which decisions can a robot make for itself?",
  items: [
    {
      tag: "Already on Mars",
      title: "Pick a target",
      body:
        "Scientists say what kinds of rock interest them. NASA's AEGIS software looks through camera images, ranks candidates and aims a laser spectrometer at the best one, using time that would otherwise pass waiting for Earth.",
      refs: [96],
    },
    {
      tag: "Demonstrated for Mars",
      title: "Plan a drive",
      body:
        "For two Perseverance drives in December 2025, a vision-language model proposed waypoints from terrain data. The team checked the route in simulation before sending it. This is separate from the rover's own onboard navigation.",
      refs: [97],
    },
    {
      tag: "Where industry could gain",
      title: "Help the ground team",
      body:
        "Machine learning could flag unusual telemetry, sort images for limited downlink time, or suggest test cases before launch. Judge it against a baseline: faults caught, false alarms and warning time, with human review and a safe fallback.",
      refs: [96, 97],
    },
  ],
};

export const china = {
  label: "china's exploration programme",
  title: "What China is doing at the same time.",
  items: [
    {
      title: "Mars: Tianwen-1 and Zhurong",
      body: "In 2021 Tianwen-1 reached Mars orbit and landed the Zhurong rover, combining orbital mapping with surface exploration.",
      refs: [98],
    },
    {
      title: "Moon: Chang'e-6",
      body: "In 2024 Chang'e-6 brought back the first samples from the Moon's far side, using a relay satellite to talk to Earth from the side that never faces us.",
      refs: [99],
    },
    {
      title: "Tiangong space station",
      body:
        "Tiangong hosts crews and experiments in low Earth orbit. On 25 November 2026 Shenzhou-24 docked, carrying Pakistan's Muhammad Zeeshan Ali, the station's first international visitor.",
      refs: [100, 126],
    },
    {
      title: "Asteroid: Tianwen-2",
      body: "In July 2026 China confirmed Tianwen-2 had reached near-Earth asteroid Kamoʻoalewa for close observations. On 5 December it collected a sample, due back on Earth in late 2027.",
      refs: [101, 135],
    },
    {
      title: "Lunar south pole: Chang'e-7",
      body: "Chang'e-7 is meant to survey the south polar region and its resources. In August 2026 China said it could not fly in its planned 2026 window; 2027 is the next opportunity.",
      refs: [102, 148],
    },
  ],
  note: "Two Chinese agencies share the work: CNSA runs robotic Moon and planet missions, while CMSA runs human spaceflight and Tiangong.",
  noteRefs: [98, 100],
};

export const atlas = {
  label: "space agency atlas",
  title: "Sixteen agencies, one recent milestone each.",
  intro:
    "Exploration is a team sport: different agencies often own essential parts of the same flight. Each entry gives a dated milestone and why it matters for engineering.",
  regions: [
    {
      name: "North America",
      agencies: [
        {
          code: "NASA",
          country: "United States",
          area: "Crewed lunar flight",
          when: "10 Apr 2026",
          what: "Artemis II's four astronauts returned after flying around the Moon, the first test of Orion's life support with people aboard.",
          why: "The 2027 Earth-orbit test lets crews practise working across two vehicles close to home before landing in 2028.",
          refs: [89, 90],
        },
        {
          code: "CSA",
          country: "Canada",
          area: "Lunar robotics",
          when: "2025–26",
          what: "Canada advanced the design of Canadarm3 and, after NASA cancelled Gateway in March 2026, said it would redirect that investment to the next phase of lunar exploration.",
          why: "Canada also funded a lunar utility vehicle to move supplies and help astronauts; Canadarm2 already moves cargo on the ISS.",
          refs: [110, 105],
        },
      ],
    },
    {
      name: "South America",
      agencies: [
        {
          code: "AEB",
          country: "Brazil",
          area: "Earth observation with China",
          when: "2025 results",
          what: "Brazil and China approved the CBERS-6 design and moved to building it. Brazil supplies the spacecraft platform, China the imaging radar.",
          why: "Radar sees through cloud and at night, so flood teams can map an area even under storm clouds.",
          refs: [111, 112],
        },
      ],
    },
    {
      name: "Europe and Russia",
      agencies: [
        {
          code: "ESA",
          country: "European member states",
          area: "Planetary defence",
          when: "25 Nov 2026",
          what: "Hera released close-up images of the crater NASA's DART spacecraft made on the asteroid moon Dimorphos in 2022.",
          why: "Measuring the asteroid's structure shows how a future threatening asteroid might respond to a push.",
          refs: [113],
        },
        {
          code: "CNES",
          country: "France",
          area: "Instruments and rover operations",
          when: "Oct 2026",
          what: "Japan's MMX launched with a French infrared spectrometer and the IDEFIX rover built by CNES and DLR.",
          why: "French and German control centres will share rover operations on Phobos.",
          refs: [114, 115],
        },
        {
          code: "DLR",
          country: "Germany",
          area: "Small-body robotics",
          when: "10 Nov 2026",
          what: "IDEFIX woke up aboard MMX and passed its first full in-flight functional test.",
          why: "Driving on Phobos will test whether wheels can grip in very weak gravity.",
          refs: [116],
        },
        {
          code: "Roscosmos",
          country: "Russia",
          area: "Orbital cargo",
          when: "26 Nov 2026",
          what: "The uncrewed Progress 97 cargo ship docked with the ISS two days after launch from Kazakhstan.",
          why: "Regular resupply runs are what keep a crewed station working.",
          refs: [117, 106],
        },
      ],
    },
    {
      name: "Southern Africa",
      agencies: [
        {
          code: "SANSA",
          country: "South Africa",
          area: "Space weather",
          when: "28 Nov 2026",
          what: "SANSA publishes a daily space-weather bulletin tracking solar activity and Earth's magnetic environment.",
          why: "Operators who rely on radio or satellite navigation check it before planning work.",
          refs: [118],
        },
      ],
    },
    {
      name: "West Asia",
      agencies: [
        {
          code: "UAE Space Agency",
          country: "United Arab Emirates",
          area: "Asteroid exploration",
          when: "27 Apr 2026",
          what: "Progress review of full-scale hardware for MBR Explorer, the Emirates Mission to the Asteroid Belt.",
          why: "Visiting seven asteroids lets scientists compare material formed in different conditions.",
          refs: [119, 120],
        },
      ],
    },
    {
      name: "South and Southeast Asia",
      agencies: [
        {
          code: "ISRO",
          country: "India",
          area: "Crew recovery and launch systems",
          when: "Jul and Nov 2026",
          what: "An airdrop tested Gaganyaan's main parachutes, and a GSLV engine passed its flight acceptance test.",
          why: "One test checks how a crew capsule slows for recovery; the other whether an engine is ready to fly.",
          refs: [121, 122],
        },
        {
          code: "MYSA",
          country: "Malaysia",
          area: "Satellite testing and flood mapping",
          when: "24 Nov 2026",
          what: "MYSA showed industry its Banting facility where satellites are assembled, integrated and tested, after reviewing Malaysia's space plan to 2030.",
          why: "Its eBanjir service uses satellite and drone images to map how far floods have spread.",
          refs: [123, 124, 125],
        },
        {
          code: "SUPARCO",
          country: "Pakistan",
          area: "Human spaceflight research",
          when: "25 Nov 2026",
          what: "Muhammad Zeeshan Ali reached Tiangong on Shenzhou-24 as payload specialist for Pakistan's experiments.",
          why: "Pakistan provides the experiments and a trained operator; China provides the ride and the lab.",
          refs: [126],
        },
      ],
    },
    {
      name: "East Asia",
      agencies: [
        {
          code: "CNSA",
          country: "China",
          area: "Robotic asteroid exploration",
          when: "5 Dec 2026",
          what: "Tianwen-2 touched down on asteroid Kamoʻoalewa and collected a sample, after photographing it from about 20 km in July.",
          why: "Close-up images help pick a safe sampling spot.",
          refs: [127, 135],
        },
        {
          code: "CMSA",
          country: "China",
          area: "Crewed station operations",
          when: "25 Nov 2026",
          what: "Shenzhou-24 docked automatically with Tiangong about three and a half hours after launch.",
          why: "Fast, automated rendezvous makes crew swaps and experiments routine.",
          refs: [128, 129],
        },
        {
          code: "JAXA",
          country: "Japan",
          area: "Mars moon sample return",
          when: "20–21 Oct 2026",
          what: "MMX launched and finished its first critical operations the next day, carrying the IDEFIX rover.",
          why: "MMX will study Phobos and Deimos and bring material from Phobos back to Earth.",
          refs: [130, 115],
        },
        {
          code: "KASA",
          country: "South Korea",
          area: "Launch and Earth observation",
          when: "7 Oct 2026",
          what: "The fifth Nuri rocket launched five microsatellites for an Earth-observing constellation, and all five made contact.",
          why: "Several satellites can revisit a place sooner, which matters for fast-changing events.",
          refs: [131, 132],
        },
      ],
    },
  ],
  tip: "When you read a mission announcement, look for four roles: who funds it, who operates the spacecraft, who built the instruments and who launches it.",
};

export const learnNext = {
  label: "what to learn next",
  title: "Could you plan one sol of rover work?",
  steps: [
    {
      title: "Follow one measurement home",
      body:
        "Trace a rock photo from the camera, to onboard storage, to a relay orbiter, to a ground antenna, to a scientist's screen. Learn field of view, resolution and calibration on the way.",
      refs: [85],
    },
    {
      title: "Build an energy budget",
      body: "Work out whether the day's activities fit the energy you have (worked example on the right).",
      refs: [134],
    },
    {
      title: "Study how things fail",
      body:
        "Learn wheel slip, heat loss in thin air, radiation effects on electronics and safe mode. For each hazard, name a sensor, a warning sign and one action the robot can take while waiting for Earth.",
      refs: [109],
    },
    {
      title: "Read a mission like a scientist",
      body:
        "Pick a science question, the instrument that answers it, the drive you can afford and a result that would change your mind. For a crew, add air, water, radiation and a way home.",
      refs: [108],
    },
  ],
  budget: {
    title: "Worked example: one sol on a hypothetical rover",
    capacity: 120,
    plans: [
      {
        name: "Normal sol",
        parts: [
          { label: "Drive (40 W × 2 h)", wh: 80 },
          { label: "Instrument (20 W × 1 h)", wh: 20 },
          { label: "Reserve", wh: 20, kind: "reserve" },
        ],
      },
      {
        name: "Cold sol",
        parts: [
          { label: "Drive", wh: 80 },
          { label: "Instrument", wh: 20 },
          { label: "Extra heating", wh: 30, kind: "heat" },
        ],
      },
    ],
    question: "120 Wh are left after heaters and radio. A cold night adds 30 Wh of heating and the plan runs 10 Wh over. Which activity would you shorten?",
  },
};

export const glossary = {
  label: "glossary",
  title: "Space words, in plain language.",
  groups: [
    {
      letters: "A–E",
      terms: [
        ["Assembly, integration and test (AIT)", "Building the parts, connecting them and checking the whole spacecraft works together.", "malaysia"],
        ["Asteroid", "A small rocky or metal body orbiting the Sun; some have moons of their own, like Didymos and Dimorphos.", "atlas"],
        ["Autonomy", "Making decisions on board within limits set by people, such as stopping at a dangerous slope.", "ai-ops"],
        ["Calibration", "Checking an instrument against a known reference so its readings can be trusted.", "learn-next"],
        ["Commissioning", "Checks after launch or landing that show a spacecraft is ready for its real work.", "curiosity"],
        ["Constellation", "Several satellites working together so one can see a place soon after another has passed.", "atlas"],
        ["Cruise", "The travel phase between departure and arrival.", "mission-clock"],
        ["Docking", "Two spacecraft physically joining in space, usually with a sealed passage between them.", "china"],
        ["Downlink", "The radio link from a spacecraft towards the ground.", "curiosity-ops"],
        ["Earth observation", "Measuring Earth's land, oceans or air from above, for example mapping floodwater.", "malaysia"],
        ["Entry, descent and landing (EDL)", "The sequence from hitting the atmosphere to touchdown.", "curiosity"],
      ],
    },
    {
      letters: "F–L",
      terms: [
        ["Flyby", "A close pass that observes a target and keeps going.", "atlas"],
        ["Habitability", "Whether an environment could have supported life.", "rovers"],
        ["International Space Station (ISS)", "A crewed research station in low Earth orbit run by an international partnership.", "logistics"],
        ["Lander", "A spacecraft designed to touch down on a surface.", "first-steps"],
        ["Launch window", "The time when a launch can put a spacecraft on a good path to its target.", "mission-clock"],
        ["Light time", "How long a signal takes to travel between sender and receiver at the speed of light.", "mars-now"],
        ["Low Earth orbit (LEO)", "Orbits below about 2,000 km, where the ISS and Tiangong fly.", "china"],
      ],
    },
    {
      letters: "M–Q",
      terms: [
        ["Microgravity", "Near-weightlessness in free fall; astronauts float because they and the station fall together.", "china"],
        ["Orbit", "A curved path around a body, kept by moving sideways fast enough to keep falling around it.", "first-steps"],
        ["Orbit insertion", "A burn that puts a spacecraft into its intended orbit, like Mangalyaan braking at Mars.", "mangalyaan"],
        ["Orbiter", "A spacecraft designed to circle its target and often relay signals from the surface.", "first-steps"],
        ["Payload", "The equipment or cargo that does the mission's work.", "first-steps"],
        ["Planetary defence", "Finding risky asteroids and testing ways to change their paths.", "atlas"],
        ["Planetary protection", "Rules that limit carrying life between worlds, in both directions.", "stays-on-mars"],
      ],
    },
    {
      letters: "R–W",
      terms: [
        ["Radar", "Sends radio waves and measures the echoes; can see through cloud and darkness.", "atlas"],
        ["Radioisotope thermoelectric generator (RTG)", "Turns heat from natural radioactive decay into electricity.", "power"],
        ["Regolith", "Loose dust, grains and broken rock covering a surface.", "atlas"],
        ["Relay orbiter", "An orbiter that receives data from a surface robot and forwards it to Earth.", "curiosity-ops"],
        ["Remote sensing", "Measuring something from a distance using the light, heat or radio waves it gives off or reflects.", "malaysia"],
        ["Rendezvous", "Bringing two objects close together in space under control.", "china"],
        ["Rideshare", "A launch where several customers' payloads share one rocket.", "logistics"],
        ["Rover", "A mobile robot that carries instruments across a surface.", "rovers"],
        ["Safe mode", "A protective state after a fault that keeps the basics running until Earth gets in touch.", "learn-next"],
        ["Sample return", "Bringing material from another world back to Earth for laboratory study.", "first-steps"],
        ["Sol", "One Martian day, about 24 hours 39 minutes.", "mission-clock"],
        ["Space weather", "Changes in space conditions driven by the Sun that can disturb radio and navigation.", "atlas"],
        ["Spectrometer", "Splits a signal by wavelength or energy to identify what something is made of.", "curiosity-ops"],
        ["Telemetry", "Health measurements a spacecraft sends home, such as battery voltage or temperature.", "ai-ops"],
        ["Uplink", "The radio link from the ground to a spacecraft, used to send commands.", "curiosity-ops"],
        ["Watt (W) and watt-hour (Wh)", "Watts measure power right now; watt-hours measure energy used over time.", "learn-next"],
        ["Waypoint", "A location used to guide a route; the rover works out the small obstacles between them.", "ai-ops"],
      ],
    },
  ],
  more: "For more terms, see NASA's Basics of Spaceflight glossary.",
  moreRefs: [133],
};

const ref = (id, title, publisher, href) => ({ id, title, publisher, href });

export const guideReferences = [
  ref(75, "Oct. 4, 1957: Sputnik, Dawn of the Space Age", "NASA", "https://www.nasa.gov/image-article/oct-4-1957-sputnik-dawn-of-space-age/"),
  ref(76, "April 1961: First Human Entered Space", "NASA", "https://www.nasa.gov/image-article/april-1961-first-human-entered-space/"),
  ref(77, "Surveyor 1", "NASA Science", "https://science.nasa.gov/mission/surveyor-1/"),
  ref(78, "Viking", "NASA Science", "https://science.nasa.gov/mission/viking/"),
  ref(79, "Mars Pathfinder", "NASA Science", "https://science.nasa.gov/mission/mars-pathfinder/"),
  ref(80, "Mars Exploration Rover: Opportunity", "NASA Science", "https://science.nasa.gov/mission/mer-opportunity/"),
  ref(81, "Mars Science Laboratory: Curiosity", "NASA Science", "https://science.nasa.gov/mission/msl-curiosity/"),
  ref(82, "Mars 2020: Perseverance", "NASA Science", "https://science.nasa.gov/mission/mars-2020-perseverance/"),
  ref(83, "Mars 2020 landing press kit: mission timeline", "NASA JPL", "https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/"),
  ref(84, "What it takes to get us to Mars and back", "NASA", "https://www.nasa.gov/general/what-it-takes-to-get-us-to-mars-and-back-featuring-patrick-chai/"),
  ref(85, "Mars Relay Network", "NASA Science", "https://science.nasa.gov/mars/mars-relay-network/"),
  ref(86, "NASA's Mars Helicopter Spots Gear That Helped Perseverance Rover Land", "NASA JPL", "https://www.jpl.nasa.gov/news/nasas-mars-helicopter-spots-gear-that-helped-perseverance-rover-land/"),
  ref(87, "Planetary Protection", "NASA Office of Safety and Mission Assurance", "https://sma.nasa.gov/sma-disciplines/planetary-protection"),
  ref(88, "Artemis I", "NASA", "https://www.nasa.gov/mission/artemis-i/"),
  ref(89, "NASA Welcomes Record-Setting Artemis II Moonfarers Back to Earth", "NASA", "https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/"),
  ref(90, "NASA Shares Plans to Accelerate Artemis Return to Moon (Nov 2026)", "NASA", "https://www.nasa.gov/missions/artemis/nasa-shares-plans-to-accelerate-artemis-return-to-moon/"),
  ref(91, "NASA Science Continues After Firefly's First Moon Mission Concludes", "NASA", "https://www.nasa.gov/news-release/nasa-science-continues-after-fireflys-first-moon-mission-concludes/"),
  ref(92, "Falcon 9", "SpaceX", "https://www.spacex.com/vehicles/falcon-9/"),
  ref(93, "Transporter-18 rideshare mission", "SpaceX", "https://www.spacex.com/launches/transporter18/"),
  ref(94, "SpaceX Dragon Returns from Space Station with NASA Cargo", "NASA", "https://www.nasa.gov/news-release/spacex-dragon-returns-from-space-station-with-nasa-cargo/"),
  ref(95, "NASA Astronauts Safely Splash Down after First Commercial Crew Flight to Space Station", "NASA", "https://www.nasa.gov/news-release/nasa-astronauts-safely-splash-down-after-first-commercial-crew-flight-to-space-station/"),
  ref(96, "AEGIS: Autonomous Exploration for Gathering Increased Science", "NASA AMMOS", "https://ammos.nasa.gov/aegis/"),
  ref(97, "NASA's Perseverance Rover Completes First AI-Planned Drive on Mars", "NASA JPL", "https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/"),
  ref(98, "Zhurong rover", "CNSA", "https://www.cnsa.gov.cn/english/n6465652/n6465653/c6840321/content.html"),
  ref(99, "Chang'e-6 sample science", "CNSA", "https://www.cnsa.gov.cn/english/n6465652/n6465653/c10687632/content.html"),
  ref(100, "Shenzhou-24 mission", "China Manned Space", "https://en.cmse.gov.cn/missions/shenzhou24/"),
  ref(101, "China's Tianwen-2 reaches target asteroid (Jul 2026)", "SCIO", "https://english.scio.gov.cn/chinavoices/2026-07/06/content_118584558.html"),
  ref(102, "Chang'e-7 schedule notice (Aug 2026, Chinese)", "China Manned Space", "https://www.cmse.gov.cn/xwzx/202608/t20260823_57750.html"),
  ref(103, "Mars Express overview", "ESA", "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express_overview"),
  ref(104, "European Service Module", "NASA", "https://www.nasa.gov/humans-in-space/orion-spacecraft/european-service-module/"),
  ref(105, "About Canadarm2", "Canadian Space Agency", "https://www.asc-csa.gc.ca/eng/iss/canadarm2/about.asp"),
  ref(106, "Space Station International Cooperation", "NASA", "https://www.nasa.gov/international-space-station/space-station-international-cooperation/"),
  ref(107, "MYSA client charter and services", "MYSA", "https://www.mysa.gov.my/client-charter/"),
  ref(108, "How We Land on Mars", "NASA Science", "https://science.nasa.gov/planetary-science/programs/mars-exploration/mission-timeline/how-we-land-on-mars/"),
  ref(109, "Perseverance rover components", "NASA Science", "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/"),
  ref(110, "CSA Departmental Results Report 2025–2026", "Canadian Space Agency", "https://www.asc-csa.gc.ca/eng/publications/drr-2025-2026.asp"),
  ref(111, "Relatório de gestão AEB 2025 (Portuguese PDF)", "AEB", "https://www.gov.br/aeb/pt-br/acesso-a-informacao/auditorias/prestacao-de-contas/relatorio-de-gestao-aeb-2025.pdf"),
  ref(112, "CBERS-6 joint development protocol (Portuguese)", "AEB", "https://www.gov.br/aeb/pt-br/assuntos/noticias/decreto-legislativo-aprova-texto-do-protocolo-complementar-de-desenvolvimento-conjunto-do-cbers-6/"),
  ref(113, "Hera reveals stadium-sized asteroid crater left after spacecraft impact (Nov 2026)", "ESA", "https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact"),
  ref(114, "MMX (French)", "CNES", "https://cnes.fr/projets/mmx"),
  ref(115, "MMX mission", "DLR", "https://www.dlr.de/en/research-and-transfer/projects-and-missions/mmx"),
  ref(116, "MMX launches IDEFIX rover on its way to Phobos (2026)", "DLR", "https://www.dlr.de/en/latest/news/2026/mmx-mission-successfully-launches-idefix-rover-on-its-way-to-martian-moon-phobos"),
  ref(117, "Progress cargo craft docks to station on Thanksgiving Day (Nov 2026)", "NASA", "https://www.nasa.gov/blogs/spacestation/2026/11/26/progress-cargo-craft-docks-to-station-on-thanksgiving-day/"),
  ref(118, "Daily space weather conditions", "SANSA", "https://spaceweather.sansa.org.za/products-and-services/current-conditions/daily-conditions"),
  ref(119, "Al Falasi meets Emirates Mission to the Asteroid Belt team (Apr 2026)", "UAE Space Agency", "https://space.gov.ae/en/media-center/news/27/4/2026/al-falasi-meets-emirates-mission-to-the-asteroid-belt-team-in-the-united-states"),
  ref(120, "Emirates Mission to the Asteroid Belt", "UAE Space Agency", "https://space.gov.ae/en/projects-and-initiatives/space-exploration/emirates-mission-to-the-asteroid-belt"),
  ref(121, "Integrated main parachute air drop test", "ISRO", "https://www.isro.gov.in/Integrated_Main_Parachute_Air_Drop_Test.html"),
  ref(122, "Cryogenic engine test for GSLV", "ISRO", "https://www.isro.gov.in/Cryogenic_engine_test_GSLV.html"),
  ref(123, "MYSA Industry Open Day: Beyond Space 2026 (Malay)", "MYSA", "https://www.mysa.gov.my/mysa-industry-open-day-beyond-space-2026-pada-24-november-2026/"),
  ref(124, "Malaysia Space Exploration 2030 expert panel session (Malay)", "MYSA", "https://www.mysa.gov.my/sesi-libat-urus-malaysia-space-exploration-2030-mse2030-bersama-panel-pakar-tahun-2026-2-4-november-2026-2/"),
  ref(125, "eBanjir system (Malay)", "MYSA", "https://www.mysa.gov.my/sistem-ebanjir-2/"),
  ref(126, "Astronaut mission timeline", "SUPARCO", "https://astronaut.suparco.gov.pk/timeline"),
  ref(127, "Tianwen-2 arrival and images (Chinese)", "CNSA", "https://www.cnsa.gov.cn/n6758823/n6758838/c10760422/content.html"),
  ref(128, "Shenzhou-24 docking report (Chinese)", "China Manned Space", "https://www.cmse.gov.cn/xwzx/202611/t20261125_57897.html"),
  ref(129, "Shenzhou-24 international crew and research (Chinese)", "China Manned Space", "https://www.cmse.gov.cn/xwzx/202611/t20261124_57876.html"),
  ref(130, "MMX launch and critical operations (Japanese)", "JAXA", "https://www.jaxa.jp/press/2026/10/20261021-1_j.html"),
  ref(131, "Fifth Nuri launch (Korean)", "KASA", "https://www.kasa.go.kr/prog/bbsArticle/BBSMSTR_000000000041/view.do?mno=sub01_01&nttId=B000000003540Mx8yH5"),
  ref(132, "First contacts with Nuri microsatellites (Korean)", "KASA", "https://www.kasa.go.kr/prog/bbsArticle/BBSMSTR_000000000041/view.do?mno=sub01_01&nttId=B000000003541Qe5iJ1"),
  ref(133, "Basics of Spaceflight: Glossary", "NASA Science", "https://science.nasa.gov/learn/basics-of-space-flight/glossary/"),
  ref(134, "Mars 2020 launch press kit: power", "NASA JPL", "https://www.jpl.nasa.gov/news/press_kits/mars_2020/launch/mission/spacecraft/power/"),
];
