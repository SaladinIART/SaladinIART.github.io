// R&D Log content. Owner approved the text and pictures on 1 Dec 2026, with the roles reworded as the owner asked.
//
// Explorer 6 "current" figures come from one committed revision, b9e5238 (1 Dec 2026): 11.02 kg, 98.3 N,
// main pivots 1.51 worst, bogie 1.72, kingpins 0.48. Entries about earlier revisions say which one.
// Wording follows JOINT_DECISIONS.md (1 Dec 2026). No prices, no design files.

import explorer6Cad from "./img/explorer6-cad.webp";
import kitCad from "./img/steel-robot-kit-cad.webp";

export const intro = {
  kicker: "Salbotics R&D Log",
  title: "What went wrong in my designs, and what I changed.",
  sub:
    "I'm designing two robots: a small steel robot kit and a six-wheel rover called Explorer 6. This page shows " +
    "the problems the checks found, the decisions that followed, and what I still don't know.",
  boundary:
    "Neither robot has been built or measured. The results here come from calculations, 3D models and computer " +
    "checks, and each one says which.",
};

export const evidenceLabels = {
  calculated: "Calculated",
  fea: "Calculated (computer stress check)",
  "cad-checked": "CAD-checked",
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
    date: "As of 1 Dec 2026, 8 am",
    line:
      "Pivot redesign under way. Main and bogie pivots pass the calculated rule; the steering pivots fail it " +
      "and are next.",
    next: "Load one main pivot sideways and measure how far it tilts.",
  },
];

export const leadCards = [
  {
    id: "bearing",
    figure: "bearing",
    project: "Explorer 6",
    date: "29 Nov to 1 Dec 2026, 8 am",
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
          "The main pivots now have a worst margin of 1.51 against the rule of 1.5. The bogie pivots had the same " +
          "fault and now have 1.72. The steering pivots are at 0.48 and still fail. Fixing them adds weight, which " +
          "will push the main pivots below 1.5 unless something else changes.",
      },
    ],
    lesson: "A part that passes can hide a part that was never checked. Follow the load through every joint.",
    roles:
      "I made the decisions: the load rule, the wider bearing spacing and the wider robot. The calculations and CAD " +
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
          "more: the 1 December design is heavier, and the same check gives 98.3 N.",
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
        "steering servos above four corner wheels and green motors at every wheel.",
      caption: "CAD picture, 1 Dec 2026, 8 am revision. Not a photo: the rover has not been built. Wires aren't drawn.",
    },
    points: [
      { x: 38.5, y: 42, text: "Main pivot: hollow, so the cables can pass through it." },
      { x: 30, y: 35, text: "Powered knee: raises or lowers the body against the wheels." },
      { x: 55, y: 25.5, text: "Bar that links the left and right sides, so the body averages their tilt." },
      { x: 46.5, y: 60, text: "Bogie: the rocking arm that carries the front two wheels on each side." },
      { x: 9, y: 37, text: "Steering servo, one at each of the four corners." },
      { x: 37, y: 63, text: "A motor at every wheel." },
    ],
    decision:
      "Each arm is split at its pivot into two parts with a powered actuator between them. Changing the arm's shape " +
      "is how the body moves up or down against the wheels.",
    parts: "Parts list: held back, because the current order still lists bearings the redesign replaced.",
    next:
      "Load one main pivot sideways and measure the tilt. If it tilts more than the limit to be agreed, the bearing " +
      "spacing reopens. Five minutes of slope climbing with the motor's temperature recorded comes after that.",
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
        title: "Six of ten parts failed the shock check",
        evidence: "fea",
        problem: "Six of ten parts failed an assumed 3 g check. Bent edges on the arms had to stop where the load peaks.",
        change: "U-shaped heads passed. The arms became box tubes.",
        open: "The 3 g load is an assumption.",
      },
      {
        title: "Lighter motors were turned down",
        evidence: "calculated",
        problem:
          "At 9.1 kg, a 20° slope needs 4.3 kg·cm per wheel. Both lighter gear ratios are limited to 4 kg·cm of " +
          "continuous load by their supplier.",
        change: "The heavier motors stayed, and the 9.1 kg target was withdrawn.",
        open: "Motor heating isn't measured.",
      },
      {
        title: "There was no safe path for the cables",
        evidence: "calculated",
        problem: "None of the outside cable routes examined stayed 3 mm clear as the arms moved.",
        change: "A hollow pivot shaft, so the cables pass through the joint.",
        open: "The full cable routing is still unfinished.",
      },
      {
        title: "Reliability won over the weight targets",
        evidence: "calculated",
        problem: "Cut-outs saved 293 g, but the 7.5 kg target was missed, and a later 9.1 kg target was withdrawn.",
        change:
          "Reliability came first. At the 1 December revision it is 11.02 kg, because the pivot fixes added weight.",
        open: "This is a calculated mass from CAD and allowances. Nothing has been weighed.",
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
    first: "A bearing redesign used the smaller load model, and failed.",
    later: "The rule became both load models, plus sideways pushes.",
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
    "Design files aren't released. The pictures and decisions are.",
  ],
};
