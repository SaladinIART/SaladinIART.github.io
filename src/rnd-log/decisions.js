// Explorer 6: decisions that pulled both ways. Owner approved on 28 Dec 2026.
//
// Every number comes from the public repository at EVIDENCE_COMMIT (E6_TECHNICAL_REPORT.md, E6_LOOKOUT_CHECKS.md, E6_FLOOR_LOGIC.md,
// E6_BRAKE_STUDY.md, E6_SIM_CHECKS.md, E6_GAPS.md and docs/DECISIONS.md). Links are pinned to that commit so the text and its
// proof can't drift apart. Nothing here is measured. No prices.
// Decision 9, the map pack (28 Dec 2026), has its proof at MAP_COMMIT: E6_MAP_PACK.md, D-049 and sim/out/e6_map_proof.json.
// Decision 10, the battery (30 Dec 2026), has its proof at BATTERY_COMMIT: E6_BATTERY.md and D-054.

const EVIDENCE_COMMIT = "f40dac0";
const MAP_COMMIT = "1f8de27";
const ESTOP_COMMIT = "dac498c"; // the e-stop numbers of 29 Dec 2026
const BATTERY_COMMIT = "3a9152b";
const repo = "https://github.com/SaladinIART/salbotics-explorer";
export const fileLink = (path) => `${repo}/blob/${EVIDENCE_COMMIT}/${path}`;
const mapLink = (path) => `${repo}/blob/${MAP_COMMIT}/${path}`;
const batteryLink = (path) => `${repo}/blob/${BATTERY_COMMIT}/${path}`;
const rover = (path) => fileLink(`product/rover/${path}`);
const estopLink = (path) => `${repo}/blob/${ESTOP_COMMIT}/product/rover/${path}`;

export const repoLink = { label: "Explorer 6 on GitHub", href: repo };

export const decisionsIntro =
  "Finding a fault is the easy half. The harder half is choosing when two good reasons point in opposite directions, and " +
  "the information is incomplete. These are the ten choices that shaped Explorer 6. Each one shows what I turned down, " +
  "what my choice cost, and what would make me reopen it. I made the decisions; AI tools helped with the sums, the " +
  "simulations and the drafts.";

export const decisions = [
  {
    id: "simulate-first",
    date: "2 Dec 2026",
    evidence: "simulated",
    title: "Stop buying parts, or start building?",
    conflict:
      "A real part teaches things no model can. But the circuit boards were ready to order, and the software they would " +
      "run had never driven this robot, not even in a simulator.",
    choice: "I stopped all buying and ran the robot's real control software against a model of the robot first.",
    options: [
      { name: "Order the boards and learn on the bench", verdict: "Fastest to real data. A wiring or logic mistake would then be fixed in copper, not in a file." },
      { name: "Simulate with a simplified copy of the software", verdict: "Easier to set up, but a copy hides the faults in the original." },
      { name: "Simulate with the robot's own software", verdict: "Chosen. More work to connect, and it tests the code that will really run.", chosen: true },
    ],
    why:
      "The order of work should follow the cost of being wrong. Changing a line of code costs minutes. Changing an ordered " +
      "board costs weeks. So everything that can be proven wrong on a laptop should be, before the first order.",
    result:
      "It paid for itself. A command to turn 90° turned the simulated robot 16°. A laser that died while driving was read as " +
      "\"nothing ahead\", and the robot drove into a wall. Neither had been noticed on paper, and both are now fixed.",
    cost:
      "Weeks of work and still not one measurement. A simulator can't tell me motor heat, gearbox drag or tyre grip, and I " +
      "had to guess all three.",
    reopen:
      "The next step is deliberately small: one motor, one driver and one wheel on a bench. If its torque, current or heat is " +
      "far from my figures, the larger design reopens before anything else is bought.",
    lesson: "Do the cheap test that can prove you wrong before the expensive one that you hope will prove you right.",
    proof: [
      { label: "What the tests found, fixed and open", href: rover("E6_GAPS.md") },
      { label: "The one-wheel bench test", href: rover("BENCH_ONE_WHEEL.md") },
    ],
  },
  {
    id: "weight",
    date: "25 to 28 Nov 2026",
    evidence: "calculated",
    title: "Hit the weight target, or keep the strength?",
    conflict:
      "A lighter robot climbs more easily and is kinder to every joint. But the parts that were easy to make lighter were the " +
      "ones carrying the load.",
    choice: "I dropped the weight target, kept the stronger motors, and now report the weight instead of chasing it.",
    options: [
      { name: "Cut more pockets in the plates", verdict: "Tried. All the pockets together saved 293 g, and 2.2 kg was still missing." },
      { name: "Fit motors of half the weight", verdict: "Rejected. At 9.1 kg a 20° slope needs about 4.3 kg·cm at each wheel, and their gearbox is limited to 4 kg·cm of continuous load." },
      { name: "Keep the strength and accept the weight", verdict: "Chosen, with the consequences written down.", chosen: true },
    ],
    why:
      "The lighter motors looked fine on the figure sellers advertise, which is stall torque. The limit that matters on a long " +
      "slope is what the gearbox can carry continuously. I would rather have a heavy robot than one that wears out its gears " +
      "to meet a number I chose before I knew the loads.",
    result:
      "The target was 7.5 kg. The design is now 12.04 kg, about 60 % over. Most of the later growth was honest: bearings, " +
      "hubs and cables that the early sums had guessed too low.",
    cost:
      "Margin, everywhere. The clearest case is the kerb: at the driver's current limit a front wheel can lift about 21.5 N up a " +
      "vertical face, and its share of the weight is about 19.5 N. That's only about 10 % to spare, before any losses.",
    reopen: "The measured heat of one motor holding the slope load for five minutes. That decides whether the motor choice was right.",
    lesson: "Check which rating the load really uses. A part can pass easily on the wrong line of its datasheet.",
    proof: [
      { label: "Decision D-037, with the rejected motors", href: fileLink("docs/DECISIONS.md#d-037-2026-11-28-new-mass-target-91-kg-lighter-motors-thinner-heads-and-deck-owner-grill") },
      { label: "The lighter parts I compared", href: rover("LIGHTER_PARTS.md") },
    ],
  },
  {
    id: "emergency-stop",
    date: "3 to 27 Dec 2026",
    evidence: "simulated",
    title: "An emergency stop that lets the robot roll away",
    conflict:
      "In an emergency, the surest action is to cut the motor power at once. But the motor drivers need that same power to " +
      "brake. On a slope, the safest button on the robot is also the one that lets it go.",
    choice: "Power is still cut at once. The slope is handled with rules until the robot has motors that hold by themselves.",
    options: [
      { name: "Brake first, then cut the power with a timer", verdict: "Rejected. If the timer fails, the power could stay on after the button is pressed." },
      { name: "Short the motors when the power drops", verdict: "Tried in simulation. It turns the roll into a creep of about 0.1 m/s. It slows the robot but doesn't hold it." },
      { name: "Add a brake that a spring applies", verdict: "Studied. The right idea, but it doesn't fit: the motor's own shaft is only 2 mm, and behind the middle motors there is 10.9 mm where the thinnest suitable brake needs 20.5 mm." },
      { name: "Cut at once and accept the roll", verdict: "Chosen, because it still works when everything else has failed.", chosen: true },
    ],
    why:
      "An emergency stop has one job, and it must not depend on a clever part working. So I kept it simple and moved the slope " +
      "problem to where it can be controlled: use the normal stop first, because that one brakes and holds. Nobody stands " +
      "below the robot, a safety rope holds it from above, and a supervisor walks beside it.",
    result:
      "With its power cut on a 20° slope, the simulated robot rolls 410 mm in the first second and passes 2 m/s within 3 m. I " +
      "had written down that rolling further than the robot's own length would reopen this decision. It does, so it is open.",
    cost: "This is the most serious open problem in the design. Rules depend on people, and people forget.",
    reopen:
      "It's already reopened. The next version should start from a motor that comes with its brake built in, the way hoist " +
      "motors do, instead of trying to add one afterwards.",
    lesson: "\"Stopped\" and \"held\" are two different things. Ask what the machine does in the second after the power is gone.",
    proof: [
      { label: "The brake study, with real brakes compared", href: estopLink("E6_BRAKE_STUDY.md") },
      { label: "Every slope and stopping result", href: estopLink("E6_SIM_CHECKS.md") },
      { label: "The hazard list", href: estopLink("E6_SAFETY.md") },
    ],
  },
  {
    id: "foot-or-kerb",
    date: "27 and 28 Dec 2026",
    evidence: "simulated",
    title: "Built to climb 15 cm. A foot is lower than that.",
    conflict:
      "Explorer 6 is meant for teaching, so students will stand around it. It's also designed to climb a 150 mm kerb. A " +
      "sensor can measure how high something is, but not whether it's a kerb or somebody's foot.",
    choice:
      "On flat floors it stops for anything low. In the climbing modes it only warns, so there only a supervisor drives, and " +
      "learners stay in the flat-floor mode.",
    options: [
      { name: "Stop for low things in every mode", verdict: "Safest around people, but a climbing robot that stops at every stone can't do its job." },
      { name: "Only warn, and trust the driver", verdict: "Rejected. At full speed, a driver would have about half a second to react." },
      { name: "Add a bumper that stops it on touch", verdict: "Rejected as the main protection. It finds the foot by hitting it, and it gets in the way of climbing." },
      { name: "Let the mode decide", verdict: "Chosen. Protection is full in normal use, and reduced only when a trained person chooses it.", chosen: true },
    ],
    why:
      "No sensor setting solves this, because the two cases measure the same. What differs is who is nearby and why. Factory " +
      "machines handle it the same way: full guarding in production, and a slow setup mode for trained people only.",
    result:
      "The three original lasers look over a 100 mm block, so the first design never stopped for one. With four floor sensors added, the " +
      "simulated robot stopped in 42 of 42 drives at blocks of 50 and 100 mm. The smallest gap left was 65 mm. I had set the " +
      "limit, 50 mm, before the first run.",
    cost:
      "Outside the flat-floor mode, the protection is a rule for people. The software doesn't enforce it, and the safety page " +
      "says so.",
    reopen: "Tests with a real sensor on black, shiny and wet floors. If it misses low things there, the rule isn't enough.",
    lesson: "When a sensor can't tell two cases apart, don't tune it harder. Change who may be there, or what the machine is allowed to do.",
    proof: [
      { label: "All the stopping tests, passed and failed", href: rover("E6_LOOKOUT_CHECKS.md") },
      { label: "Decision D-048, with its limits", href: fileLink("docs/DECISIONS.md#d-048-2026-12-27-explorer-6-v11-sees-low-things-floor-edges-and-behind-it-owner-grill") },
    ],
  },
  {
    id: "ramp-or-drop",
    figure: "edge",
    date: "27 Dec 2026",
    evidence: "simulated",
    title: "The top of a ramp looks like the top of a stair",
    conflict:
      "From a distance, the floor simply disappears in both cases. Call it a drop too soon, and the robot refuses every ramp. " +
      "Call it too late, and it falls down the stairs.",
    choice:
      "I gave the software a third answer besides \"floor\" and \"edge\": \"unsure\". When it's unsure, it slows to 0.05 m/s and " +
      "goes closer until it knows. In the flat-floor mode it stops.",
    options: [
      { name: "Treat every missing floor as a drop", verdict: "Safe, but ramps become impossible." },
      { name: "Wait until it's certain, at normal speed", verdict: "Rejected. It is only sure about 100 mm before the edge, which is too late to stop from full speed." },
      { name: "Say \"unsure\", slow down and look again", verdict: "Chosen. It buys time instead of guessing.", chosen: true },
    ],
    why:
      "Forcing a yes or a no out of poor information doesn't remove the doubt. It only hides it from the next step. Once the " +
      "doubt has a name, the robot can act sensibly on it, as a careful driver does at the top of a hill.",
    result:
      "The simulated robot stopped before every edge it met straight on, 24 of 24, and still drove up, over and down ramps of " +
      "up to 20°, 18 of 18. The software doubted the floor from about 245 mm away and was sure of a real edge at about 97 mm.",
    cost:
      "In strong daylight on a dark floor the sensor sees less than half as far, so the robot creeps at 0.10 m/s and refuses " +
      "ramps. And an edge met at an angle left exactly the 50 mm I had asked for, so there's nothing to spare.",
    reopen: "A real sensor whose view is shorter than the maker's guaranteed range, or a bracket more than 1° out of line.",
    lesson: "\"I don't know yet\" is a useful signal. Give it its own output and decide what the machine should do with it.",
    proof: [
      { label: "How the floor logic decides", href: rover("E6_FLOOR_LOGIC.md") },
      { label: "The code", href: fileLink("firmware/lib/rover_core/src/rover_floor.h") },
    ],
  },
  {
    id: "two-simulators",
    date: "8 Dec 2026",
    evidence: "simulated",
    title: "Two simulators, two answers. Which one do I believe?",
    conflict:
      "In one simulator the robot climbs a 150 mm kerb in about 6 seconds. In the other, its front wheels stall against it. At " +
      "least one of them is wrong, and one of them was telling me what I wanted to hear.",
    choice: "I kept both results, and I don't claim the climb.",
    options: [
      { name: "Adjust the second simulator until it agrees", verdict: "Rejected. With enough settings, any model can be made to agree. It would prove nothing." },
      { name: "Report only the one that climbs", verdict: "Rejected. It would have looked good right up to the first real kerb." },
      { name: "Keep both and look for the reason", verdict: "Chosen.", chosen: true },
    ],
    why:
      "When two models disagree, the useful question is what makes the answer so sensitive. A hand calculation gave a likely reason: " +
      "the wheel's push is only about 10 % above its share of the load. With so little to spare, small differences in how each " +
      "simulator treats a tyre can decide the result.",
    result: "The disagreement pointed at a thin margin in the robot itself. That's worth more than a second simulator that agrees.",
    cost: "A headline feature I can't promise. Until it's tested, 150 mm is a design goal, not an ability.",
    reopen: "A real wheel against a real kerb. If it stalls, the first thing to look at is a driver that allows more than 3 A.",
    lesson: "Don't tune a model to agree with you. Where two models part is where the real test belongs.",
    proof: [{ label: "Where the simulators agree and differ", href: rover("E6_SIM_SUMMARY.md") }],
  },
  {
    id: "over-the-limit",
    date: "1 and 2 Dec 2026",
    evidence: "fea",
    title: "Two parts over my own limit, accepted on purpose",
    conflict:
      "My rule is that no part goes above half the stress that would bend it for good. With an extra sideways push, two parts " +
      "do. Making them stronger adds weight, and that weight loads every other joint.",
    choice: "I accepted both, wrote down by how much, and left the rule itself unchanged.",
    options: [
      { name: "Strengthen both parts", verdict: "Cleaner on paper. It adds weight at the arms, just after the pivots had been redesigned to carry the last increase." },
      { name: "Relax the rule until they pass", verdict: "Rejected. This limit protects the metal itself. Moving it would make the sums pass without making either part stronger." },
      { name: "Accept them as a written exception", verdict: "Chosen. Both stay below the stress that would bend them.", chosen: true },
    ],
    why:
      "The sideways push is an assumed worst case on top of an assumed shock of three times the robot's weight. The rear arm " +
      "reaches 1.48 times the allowed stress and the bogie plate 1.32 times. Since the allowed stress is half the yield " +
      "strength, they could take roughly 1.3 and 1.5 times that load before they bend. That's less reserve than I like, but it is reserve. " +
      "I did replace a different limit for the arms, the one on bending, because I could check the gaps it stood for. The stress limit isn't a stand-in for anything, so it stays.",
    result: "The exception is on record with its numbers, and it isn't hidden behind a page of passed checks.",
    cost:
      "Less room for what I haven't calculated: fatigue, a bad hole, or a harder knock. When I accepted them they were at " +
      "1.45 and 1.29 times. The robot has gained weight since, and on 28 December the same check gave these higher numbers.",
    reopen: "It must be run again at the final weight before any arm is cut. If either part gets close to yield, it gets stronger.",
    lesson: "If you accept a risk, write down how big it is and what would change your mind. Otherwise you've only forgotten it.",
    proof: [
      { label: "Decision D-039, with the accepted exception", href: fileLink("docs/DECISIONS.md#d-039-2026-11-29-cables-cross-the-arm-pivot-through-a-hollow-pivot-shaft-owner-grill-at-cp-h3") },
      { label: "The new numbers, 28 December", href: `${repo}/blob/38b9189/product/rover/E6_MANUFACTURING.md#6-is-it-still-strong-enough` },
    ],
  },
  {
    id: "lost-drive",
    date: "16 to 25 Dec 2026",
    evidence: "record",
    title: "One drive held the work, the tools and the backups",
    conflict:
      "The laptop's own disk is small, so I had moved the project, its larger tools and the weekly backups to one " +
      "external drive. It was tidy and fast. It was also a single point of failure, and on 16 December it failed.",
    choice: "I rebuilt the project from its online copy, without the parts I couldn't recover, and changed where backups live.",
    options: [
      { name: "Wait for a new drive and restore everything", verdict: "Would have stopped the project for as long as it took." },
      { name: "Rebuild on the laptop, without the second simulator", verdict: "Chosen. Most of the work needed only the code, the drawings and one simulator.", chosen: true },
    ],
    why:
      "The code, decisions and results were safe on GitHub, because each finished step had been saved there. The set-up of the " +
      "second simulator wasn't, because I had treated it as a tool and not as part of the work.",
    result:
      "The code was running and passing its tests again after four days, and the full rebuild took nine. It also exposed a hidden dependency: a newer version of the " +
      "simulator gave different numbers for the same robot. The version is now fixed, and the saved results match again.",
    cost: "The second simulator is still missing, so the kerb question above can't be studied further until it's rebuilt.",
    reopen: "Nothing to reopen. Backups now go to a different place from the work, every week, and a restore has been tested.",
    lesson: "A backup on the same drive as the work isn't a backup. And if you can't rebuild your tools, they need saving too.",
    proof: [{ label: "Tool and project problems, in the technical report", href: rover("E6_TECHNICAL_REPORT.md#8-simulation-tool-and-project-problems") }],
  },
  {
    id: "map-module",
    figure: "map",
    date: "28 Dec 2026",
    evidence: "simulated",
    title: "Add a map, but keep it away from the safety stops",
    conflict:
      "Watching a robot draw a map and find itself on it is a good lesson. It needs a lidar, a sensor that measures distance all " +
      "around. The cheapest place to connect one is the last free pin of the controller that also runs the safety stops.",
    choice:
      "The lidar became an optional module with its own small Wi-Fi board. It takes only power from the robot and sends its " +
      "readings to a laptop, which draws the map. No safety stop uses it.",
    options: [
      { name: "Connect it to the robot's controller", verdict: "Rejected. One board less, but more work beside the safety code, and the pin is needed by other versions in the kit." },
      { name: "Turn one of the small lasers round and round", verdict: "Rejected. One look around would take about 12 seconds, and the robot moves too far in that time." },
      { name: "Use a well-known mapping program", verdict: "Not now. It's far better tested than mine, but it needs the ROS 2 set-up that was lost with the drive." },
      { name: "A separate module and a small mapping program", verdict: "Chosen. Without the module, the robot is exactly what it was.", chosen: true },
    ],
    why:
      "A lidar like this sees only at one height, so it misses feet and floor edges. If people believed it protected them, the robot " +
      "would be less safe with it than without it. Keeping it separate also means that adding or removing it never puts the safety " +
      "stops back in question.",
    result:
      "In five simulated drives of 23 m through a furnished flat, the wheels alone ended 9 to 16 cm off, and the map at most 2.1 cm. " +
      "Started at 50 random spots on a saved map, the robot found its place every time. Between two rooms that look the same, it " +
      "says \"not sure\" until it sees something that tells them apart.",
    cost:
      "One more board, a mapping program that only I have tested, and running time: about 4.6 hours instead of 6.2, calculated. The module " +
      "also shares the robot's Wi-Fi with the drive commands. If that link gets too busy, the robot stops when it doesn't need to.",
    reopen:
      "A real lidar that sends its data differently: the format I used comes from its maker's software for two sister models. Needless stops " +
      "while the module is sending. Or one wrong place shown as sure.",
    lesson: "An option should be able to fail, or be left at home, without changing anything the basic machine promises.",
    proof: [
      { label: "The map pack, with every result and limit", href: mapLink("product/rover/E6_MAP_PACK.md") },
      { label: "Decision D-049", href: mapLink("docs/DECISIONS.md#d-049-2026-12-28-the-map-pack-an-optional-lidar-module-for-the-kit-owner-grill") },
    ],
  },
  {
    id: "battery-pack",
    figure: "battery",
    date: "27 to 30 Dec 2026",
    evidence: "calculated",
    title: "The cheap battery fits. I chose the other one.",
    conflict:
      "At the motor drivers' limit, the robot asks 9 A from each cell of its motor battery. The loose cells on my first list are recommended " +
      "for about 2.5 A, and I found no current rating for the plastic holders they sit in. By its label, a small ready-made hobby pack " +
      "(LiPo) can give the current. It also fits the tray, and it costs much less than a pack built to order. But this robot will be used by students.",
    choice:
      "A pack of six 18650 cells, welded together by a battery shop, with a protection board. The charger watches each group of cells. The type is " +
      "chosen; nothing is bought.",
    options: [
      { name: "Keep the loose cells in holders", verdict: "Rejected. The cells are too weak for this current, and a poor contact gets hot." },
      { name: "A 3000 mAh hobby pack", verdict: "Rejected for students. It's the cheapest, but it's soft, has no protection board, and runs for only about 3.7 hours." },
      { name: "A 5200 mAh hobby pack", verdict: "Doesn't fit. It is 145 mm long, and the tray is 124 mm inside." },
      { name: "A welded pack with a protection board", verdict: "Chosen. It fits, and by calculation it runs for about 6 to 7 hours.", chosen: true },
    ],
    why:
      "The robot's software stops the motors when the battery is low, but the other electronics keep drawing from it. If someone forgets " +
      "to switch the robot off, a pack without protection is ruined. In a class, somebody will forget. The board cuts the power by itself, and the " +
      "cells have hard metal cases.",
    result:
      "The parts now protect each other in the right order. The fuse is 20 A, which is 10 A for each cell. The cells must be made for at least 15 A " +
      "and the protection board for 30 A, so the fuse is the weakest part on purpose. In the first design the board and the fuse were both 20 A, and nobody could " +
      "say which would trip first.",
    cost:
      "More money, and a shop has to build it. I don't have a price from one yet.",
    reopen:
      "No shop will build a single pack with a datasheet for its cells. Or the protection board cuts the power when the motors brake and push " +
      "current back. That gets tested on a bench supply first.",
    lesson: "Choose for the person who forgets, not for the one who knows. And make the fuse the weakest part on purpose.",
    proof: [
      { label: "The packs compared, with the currents", href: batteryLink("product/rover/E6_BATTERY.md") },
      { label: "Decision D-054", href: batteryLink("docs/DECISIONS.md#d-054-2026-12-30-a-welded-18650-motor-pack-and-a-balance-charger-owner") },
    ],
  },
];
