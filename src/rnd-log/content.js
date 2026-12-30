// R&D Log content. Owner approved the first version on 1 Dec 2026 and this update (text and picture) on 2 Dec 2026.
//
// Explorer 6 "current" figures come from one committed revision, 17a6862 (2 Dec 2026): 11.69 kg with the cables, 104.3 N,
// main pivots 1.58 worst (front and rear), bogie 1.62, kingpins 1.64; FEA of all 11 checks rerun at 11.69 kg; routes 3.18 mm worst
// over 216 poses. Dates in the history come from the repository. Entries about earlier revisions say which one.
// Wording follows JOINT_DECISIONS.md (1 Dec 2026). No prices, no design files.
// Owner approved the simulation-phase update (3-8 Dec, from salbotics-explorer 425aaac, E6_SIM_SUMMARY.md) on
// 8 Dec 2026 (PR 24). Simulated numbers carry the "simulated" label.
// Owner approved the update of 28 Dec 2026 (from salbotics-explorer f40dac0, v1.1): decisions.js, assembly.js, status, history,
// entries, limits. Each decision links to its proof in the public repository.
// Map pack added on 28 Dec 2026, from salbotics-explorer 1f8de27: decision 9, status, history, two entries.
// CAD corrections of the same evening: assembly.js "clash", history, one lesson. Owner approved both on 29 Dec 2026.

import explorer6Cad from "./img/explorer6-cad.webp";
import kitCad from "./img/steel-robot-kit-cad.webp";

export const intro = {
  kicker: "Salbotics R&D Log",
  title: "What went wrong in my designs, and what I changed.",
  sub:
    "I'm designing two robots: a small steel robot kit and a six-wheel rover called Explorer 6. This page shows " +
    "the problems the checks found, the hard choices that followed, and what I still don't know.",
  boundary:
    "Neither robot has been built or measured. The results here come from calculations, 3D models and computer " +
    "checks, and each one says which.",
};

export const evidenceLabels = {
  calculated: "Calculated",
  fea: "Calculated (computer stress check)",
  "cad-checked": "CAD-checked",
  simulated: "Simulated",
  record: "From the project record",
};

export const status = [
  {
    project: "Steel Robot Kit",
    anchor: "kit",
    date: "As of 14 Nov 2026",
    line: "Body, circuit board and battery layout designed. Not built.",
    next: "Measure one motor's stall torque and current.",
  },
  {
    project: "Explorer 6",
    anchor: "explorer-6",
    date: "Started 15 Nov 2026 · As of 30 Dec 2026",
    line:
      "Now a teaching robot, for polytechnic and university students. Version 1.1 stops for low things, floor edges and walls " +
      "behind it, in the simulator. An optional lidar module that draws maps is designed too, and also only simulated. The drawings, " +
      "software and test results are public. Nothing is built.",
    next: "Measure how well one tyre grips a dry kerb. Then one motor and one wheel on a bench: torque, current and heat.",
  },
];

export const leadCards = [
  {
    id: "bearing",
    figure: "bearing",
    project: "Explorer 6",
    date: "29 Nov to 2 Dec 2026",
    evidence: "calculated",
    title: "The plates passed. The bearings inside them didn't.",
    blocks: [
      {
        k: "What failed",
        v:
          "The arm plates passed the stress check, but that check held the bearing holes rigidly, so it couldn't " +
          "test the bearings. A separate sum put 1,647 N on each bearing of the first hollow-shaft front pair, " +
          "against a listed static rating of about 838 N. The older pair was over its rating too.",
      },
      {
        k: "Why",
        v:
          "The wheels sit further out than the pivot, so the load tries to tilt the arm sideways. Two thin bearings " +
          "only 4 mm apart have very little leverage to resist that.",
      },
      {
        k: "What changed",
        v:
          "The first fix moved the bearings 7 mm apart, but it was sized on the smaller of two load models and " +
          "failed under a sideways push. The rule became: check both models, with sideways pushes, and keep a " +
          "margin of at least 1.5. That led to bigger bearings 9 mm apart, wider hubs and a robot track of 500 mm " +
          "instead of 484 mm.",
      },
      {
        k: "Where it stands",
        v:
          "The bogie and steering pivots had the same fault. Fixing the steering pivots took them from 0.48 to 1.69, " +
          "but the added weight would have pushed the front main pivot, then at 1.51, below 1.5. A 1 mm spacer, " +
          "putting its bearings 10 mm apart, brought it to 1.64. Then the cables turned out heavier than allowed for. " +
          "At the 2 December weight the lowest margins are 1.58 on the main pivots, 1.62 on the bogie pivots and 1.64 " +
          "on the steering pivots. All 11 stress checks have been rerun, and each one meets its own rule.",
      },
    ],
    lesson: "A part that passes can hide a part that was never checked. Follow the load through every joint.",
    roles:
      "I made the decisions: the load rule, the wider bearing spacing, the spacer and the wider robot. The calculations and CAD " +
      "were AI-assisted.",
    limit:
      "The loads assume a 3 g shock and a chosen sideways push. Bearing ratings come from distributor listings " +
      "and still need the makers' sheets.",
    next:
      "Proposed: load one assembled pivot sideways on a bench and measure tilt and free play. The pass limit isn't " +
      "set yet.",
  },
  {
    id: "endpoint",
    figure: "endpoint",
    project: "Explorer 6 (18 Nov 2026 design)",
    date: "18 Nov 2026",
    evidence: "calculated",
    title: "The check stopped 1.4° too early, and missed the worst point.",
    blocks: [
      {
        k: "What failed",
        v:
          "The knee force was calculated every 2° from −21.8°. The last step landed on +22.2°, but the knee travels " +
          "to +23.6°, and the force is highest at that end.",
      },
      {
        k: "What changed",
        v:
          "The calculation now steps every 0.1° and always includes both ends. For that design the highest force " +
          "rose from 77.8 N to 80.4 N.",
      },
      {
        k: "Where it stands",
        v:
          "The correction was small, and still well under the actuator's 200 N catalogue rating. The habit mattered " +
          "more: the 2 December design is heavier, and the same check gives 104.3 N.",
      },
    ],
    lesson: "Check the ends of the range on purpose. Regular steps can skip the one point that matters.",
    roles:
      "I made the decision to accept the correction. The review that found the missed end, and the new calculation, " +
      "were AI-assisted.",
    limit: "Friction, acceleration and the actuator's real strength in the rover are not included or measured.",
    next:
      "Proposed: measure actuator load at both ends of travel with a calibrated force gauge. The tolerance isn't " +
      "set yet.",
  },
];

export const studies = [
  {
    id: "kit",
    name: "Steel Robot Kit",
    question: "Can a small teaching robot be made from bent steel sheet and parts that are easy to buy?",
    image: {
      src: kitCad,
      width: 1560,
      height: 960,
      alt:
        "CAD picture of a four-wheel robot: two grey steel decks, a green circuit board on top with two red motor " +
        "drivers on brass posts, and black wheels at the corners.",
      caption: "CAD picture, 14 Nov 2026 design. Not a photo: the robot has not been built. Wires aren't drawn.",
    },
    points: [
      { x: 27, y: 52, text: "Top deck in 2 mm steel, with a grid of holes for adding modules." },
      { x: 37, y: 44, text: "Main circuit board, joining the controller, sensors and motor drivers." },
      { x: 62, y: 13, text: "Motor drivers on posts: their pins face up, so they can't plug in face down." },
      { x: 62.5, y: 63, text: "Space between the decks for two separate battery packs." },
      { x: 78, y: 46, text: "One geared motor per wheel, four in total." },
    ],
    decision:
      "Two identical battery packs: one for the motors and one for the controller, so a stalled motor can't pull " +
      "the controller's supply down.",
    parts: "Parts list: held back until it matches the current design.",
    next:
      "Measure one motor's stall torque and stall current. If it gives less than the 4.65 kg·cm the line-follower " +
      "version needs, the motor choice reopens. The calculated figure, from one seller's table, is about 6.0.",
    entries: [
      {
        title: "A stalled motor could restart the robot's brain",
        evidence: "calculated",
        problem:
          "With an assumed pack resistance, four stalled motors (8 A) predict a controller reset once the resting " +
          "pack is below 6.83 V.",
        change: "The design separates the motor pack from the control pack.",
        open: "Pack resistance and stall current aren't measured.",
      },
      {
        title: "The current sensor was too small for a stall",
        evidence: "calculated",
        problem: "An estimated 8 to 10 A stall exceeds the standard INA219 module's 3.2 A range.",
        change:
          "The design uses a separate 0.01 ohm resistor on the board, with its own two sensing lines.",
        open: "The real stall current isn't measured.",
      },
      {
        title: "The off-road version's motors were too weak",
        evidence: "calculated",
        problem:
          "Seller data put the kit motor, in the off-road version, at 0.71 times what turning on the spot needs.",
        change: "A slower, stronger 1:78 gearbox, at an estimated 1.41 times.",
        open: "The figures come from one seller's table.",
      },
      {
        title: "The kerb target was missed",
        evidence: "calculated",
        problem:
          "Driving straight on, the estimated step height fell from about 24 to 22 mm as the CAD was refined. The " +
          "target was 40 mm.",
        change: "The claim was cut back, and a six-wheel study followed. It became Explorer 6.",
        open: "Approaching the kerb at an angle is untested.",
      },
      {
        title: "A battery plug and a diode were drawn the wrong way round",
        evidence: "cad-checked",
        problem:
          "Checking the board against its parts library found wrong pin assignments on the battery plug and a " +
          "diode. The motor drivers' pins also pointed up.",
        change: "Pins corrected, drivers raised on posts with a cable, before any board was ordered.",
        open: "No board has been made or powered.",
      },
    ],
  },
  {
    id: "explorer-6",
    name: "Explorer 6",
    question: "Can a six-wheel rover keep its wheels on rough ground, and lift its own belly off an obstacle?",
    image: {
      src: explorer6Cad,
      width: 1540,
      height: 940,
      alt:
        "CAD picture of a six-wheel rover: a grey box body with arms on each side, a red bar across the top, blue " +
        "steering servos above four corner wheels, green motors at every wheel and orange cables along the arms.",
      caption:
        "CAD picture, 2 Dec 2026 revision. Not a photo: the rover has not been built. The emergency stop and the floor sensors came later and aren't shown. Arm cables are drawn straight between " +
        "their clips; the wires inside the body aren't drawn.",
    },
    points: [
      { x: 37.3, y: 41, text: "Main pivot: hollow, so the cables can pass through it." },
      { x: 29, y: 31.5, text: "Powered knee: raises or lowers the body against the wheels." },
      { x: 58, y: 25, text: "Bar that links the left and right sides, so the body averages their tilt." },
      { x: 38, y: 54, text: "Bogie: the rocking arm that carries the front two wheels on each side." },
      { x: 10, y: 30, text: "Steering servo, one at each of the four corners." },
      { x: 34.2, y: 63.5, text: "A motor at every wheel." },
      { x: 24, y: 38.5, text: "Arm cables, on their way to the hollow pivot." },
    ],
    decision:
      "Each arm is split at its pivot into two parts with a powered actuator between them. Changing the arm's shape " +
      "is how the body moves up or down against the wheels.",
    parts: "The parts list is in the public repository. It's a plan, not a shopping list: several items are still unconfirmed.",
    history: [
      { date: "15 Nov 2026", text: "Design started: six wheels on a rocker-bogie, and the first climbing sums." },
      { date: "17 Nov", text: "First CAD, then the powered knees." },
      { date: "18 Nov", text: "The knee force check had missed the end of its travel. Corrected." },
      { date: "25 Nov", text: "Body changed from steel to aluminium, with a 7.5 kg target." },
      { date: "26 Nov", text: "Six of ten parts failed the shock check. Arms became box tubes." },
      { date: "28 Nov", text: "Lighter motors turned down. Weight targets dropped." },
      { date: "29 Nov", text: "No outside cable path found. Hollow pivot shaft chosen. Then its bearing sums failed." },
      { date: "30 Nov", text: "The pivot redesign started." },
      { date: "1 Dec", text: "Every pivot meets its bearing rule, and the stress checks are rerun." },
      { date: "2 Dec", text: "Cable routes checked and the wiring's weight worked out. All 11 stress checks run again at 11.69 kg." },
      { date: "3 Dec", text: "Hardware on hold. A hardware emergency stop added, and the three tightest checks given more room: 11.93 kg." },
      { date: "5 Dec", text: "How the robot is set up, tuned and run drawn as flowcharts, step by step." },
      { date: "6 Dec", text: "A computer model built from the CAD, its moving checks run, and the robot's real control software run against it. Two problems found (below)." },
      { date: "7 Dec", text: "Five problems that test found in the software and its test commands fixed. A second simulator set up." },
      { date: "8 Dec", text: "Four test grounds in a second simulator. Every safety rule checked; one fixed (below)." },
      { date: "16 Dec", text: "The external drive failed. The project was rebuilt from its online copy, without the second simulator." },
      { date: "25 Dec", text: "Rebuild finished. A review found ten gaps in the software, its tests and its set-up steps. Nine were closed. The robot got a clear job: teaching. Three simulator lessons written." },
      { date: "27 Dec", text: "Version 1.1: four floor sensors chosen, placed in the CAD and tested in the simulator with the robot's own software. 11.98 kg." },
      { date: "28 Dec", text: "Learners will drive only in the flat-floor mode, because the other modes only warn about a foot. An optional lidar module designed, and its live map tested in the simulator. A stricter check of the CAD found six mistakes, all corrected." },
      { date: "29 Dec", text: "A picture manual for the assembly drawn from the CAD. It showed that the steering servos held nothing, so each steering corner got a clamp. 12.04 kg." },
      { date: "31 Dec", text: "One minute of the simulated robot, on video (above)." },
    ],
    next:
      "One motor, one driver and one wheel on a bench. Torque, current and five minutes of heat, because almost every other " +
      "number depends on them. Then one main pivot is loaded sideways to measure its tilt.",
    entries: [
      {
        title: "Lifting the body needed a change of shape",
        evidence: "calculated",
        problem: "On this kind of rover the six wheels set the body's height.",
        change:
          "On the 18 November geometry, powered knees move the pivot height by +28.8 or −34.3 mm on modelled flat " +
          "ground.",
        open: "Getting off a real ridge is untested.",
      },
      {
        title: "There was no safe path for the cables",
        evidence: "calculated",
        problem: "None of the outside cable routes examined stayed 3 mm clear as the arms moved.",
        change:
          "A hollow pivot shaft, so the cables pass through the joint. The arm routes were then checked in 216 positions: " +
          "the closest gap is 3.18 mm against a rule of 3 mm. At the shaft's end they rest on a rubber ring, on purpose.",
        open:
          "Cables are drawn straight between clips. Bend radii, cables touching each other and the steering angles in " +
          "between are not checked.",
      },
      {
        title: "A motor would have hit the new cable exit",
        evidence: "calculated",
        problem:
          "With the front wheel hanging low, the middle motor swung across the place where the cables leave the hollow shaft.",
        change:
          "The design now stops the bogie at 38° that way instead of 55°, with a spacer inside the damper. A 150 mm kerb " +
          "needs 35.2°. A front wheel can now hang about 155 mm below the middle one, not 213 mm.",
        open: "The spacer and the stop have not been tried on a real damper.",
      },
      {
        title: "The wiring came out at more than twice the weight allowed",
        evidence: "calculated",
        problem: "200 g had been allowed for wiring. Worked out from the cable lengths, it came to about 526 g: 404 g of wire and 122 g of plugs, " +
          "brackets, sleeve and ends, using assumed weights.",
        change:
          "The full weight went into the sums and all 11 stress checks were run again. All met their own rules, but with little room: " +
          "the steering bracket bends 0.985 mm of its 1 mm limit, and the bogie bolt reaches 172.8 of 175 MPa.",
        open: "No cable has been made or weighed.",
      },
      {
        title: "Driving off a kerb is far harder on the wheels than allowed",
        evidence: "simulated",
        problem:
          "The parts are checked for loads up to 3 times the robot's weight. Driving down a 150 mm kerb gave 9.2 to 21.8 " +
          "times a wheel's normal load in the model, depending on the speed and how the tyre is modelled.",
        change:
          "The parts stay as they are, because the 3 g rule was meant for bumps, not drops. The rule is now: never drive off a kerb. Since " +
          "version 1.1 the simulated robot also stops before a floor edge.",
        open: "How the robot should get down from a kerb by itself is still to be decided.",
      },
      {
        title: "With the body lowered, the lasers saw the floor as an obstacle",
        evidence: "simulated",
        problem:
          "Lowering the body tips its nose down about 8°. The front lasers then met the floor 0.45 to 0.53 m ahead, nearer " +
          "than the point where the software starts ignoring the floor, so the robot kept stopping on a bare floor.",
        change:
          "The floor point for a lowered body moved to 0.45 m. Because a full-speed stop needs more room than that, the " +
          "robot now slows to 0.15 m/s whenever the body is lowered.",
        open: "Real lasers on a real floor may read differently.",
      },
      {
        title: "Asked to turn 90°, it turned 16°",
        evidence: "simulated",
        problem:
          "The software chose between turning on the spot and driving in a curve by looking at the measured speed. Near zero that " +
          "number is mostly noise, so it kept changing its mind.",
        change: "It now decides from what the driver asked for, not from the measurement.",
        open: "Tyre grip while turning is assumed.",
      },
      {
        title: "At full speed, the turn disappeared",
        evidence: "simulated",
        problem:
          "In two modes the speed limit was applied after the left and right wheels' speed controllers. Both sides hit the same ceiling, " +
          "so the difference that makes the robot turn was lost.",
        change: "The limit now comes first and slows both sides in proportion. The turn survives.",
        open: "Not tried on a real robot.",
      },
      {
        title: "A dead laser meant \"nothing ahead\"",
        evidence: "simulated",
        problem:
          "When a laser died while driving, the software took its silence for a clear path. The robot drove into a wall with no warning.",
        change:
          "Every reading now has an age. After 0.25 s without a believable one, the robot stops, names the laser and waits for a person.",
        open: "0.25 s is my choice, not a measured need.",
      },
      {
        title: "Small stones read as a 31° tilt",
        evidence: "simulated",
        problem:
          "The body leaned 2.5°, but the tilt guard stopped the robot. It averaged the size of the tilt, which is never negative, so shocks from " +
          "opposite sides added up instead of cancelling.",
        change: "The signal is now averaged first and turned into an angle afterwards. The safety limits didn't move.",
        open: "One of the eight stone layouts still gives a false warning.",
      },
      {
        title: "The sensor maker's own software could freeze the robot",
        evidence: "simulated",
        problem:
          "The driver supplied for the new floor sensors had three waiting loops with no way out. If a sensor stopped answering, the robot's " +
          "controller would have waited forever.",
        change: "Each wait now gives up and reports the sensor as missing. My changes are listed beside the maker's licence.",
        open: "Tested only against simulated sensors. No real one has been connected.",
      },
      {
        title: "Four metres wrong, and sure of it",
        evidence: "simulated",
        problem:
          "I lifted the simulated robot just after it had started a map, and put it down elsewhere. It drew the new place over the old one and " +
          "still showed its position as certain. So little was mapped that nothing contradicted it.",
        change:
          "A sudden drop in how well the readings fit now counts as being lifted. In 180 more lifts, it was never wrong and sure at the same time.",
        open: "The simulator moves the robot in an instant. Carrying it away slowly and level isn't tested.",
      },
      {
        title: "Driving past a wall, it said it was stuck",
        evidence: "simulated",
        problem:
          "In 16 of 28 drives past walls and furniture, the robot stopped although it was moving normally. Two of the three front lasers look 45° " +
          "sideways. Along a wall their distance stays the same, which looked like no progress.",
        change: "Only the laser that looks straight ahead now decides. In 73 drives there was no false stop.",
        open: "If the wheels spin with something only at the robot's side, it no longer notices.",
      },
    ],
  },
];

export const lessons = [
  {
    first: "The kit couldn't reach its 40 mm kerb target.",
    later: "That shortfall became the starting point of the six-wheel study.",
  },
  {
    first: "A force check missed the end of the knee's travel.",
    later: "The calculation now includes both ends, and a separate jumping study was recalculated.",
  },
  {
    first: "A socket tool clash in the CAD was excused as a bench job, but the CAD of the bench assembly clashed too.",
    later: "The excuse was withdrawn, the bolts moved 0.5 mm, and every similar case was checked again.",
  },
  {
    first: "The clash check skipped parts bolted to the same arm, and two of them overlapped.",
    later: "Every pair of parts is now compared, each time the CAD is built.",
  },
  {
    first: "A bearing redesign used the smaller load model, and failed.",
    later: "The rule became both load models, plus sideways pushes.",
  },
  {
    first: "A dead laser was read as a clear path.",
    later: "The floor sensors were designed the other way round: silent, frozen or covered means stop.",
  },
  {
    first: "The wiring weight was a round guess.",
    later: "It is now worked out from every cable's length, and the parts were checked again with it.",
  },
];

export const working = {
  roles: [
    "I made the decisions.",
    "AI tools (Claude and Codex) assisted with building it: the CAD, the calculations, the drafts and the reviews.",
  ],
  harness:
    "Running the work this way is also an example of my harness engineering: the rules AI tools work inside. One " +
    "small step at a time, a pass-or-fail test for each step, an evidence label on the numbers, failed results kept " +
    "on record, and one AI reviewing selected work by another.",
  harnessLink: { label: "How I run AI tools on engineering work", to: "/projects/ai-assisted-engineering-workflow" },
  limits: [
    "No hardware yet. I work with a laptop, computer models and published part data, so the checks are only as " +
      "good as the assumptions behind them.",
    "Weight, friction, motor heat, bearing play and ground contact all need a real part to measure.",
    "Explorer 6's drawing scripts, software, decisions and test results are public. The steel kit's design files aren't released.",
  ],
};
