// Explorer 6: how the assembly changed, with before and after pictures. Owner approved on 28 Dec 2026.
//
// The pictures come from the project's own CAD. The older versions were rebuilt on 28 Dec 2026 from the public repository's history
// (25 Nov eb1778f, 29 Nov e3c9f50, 30 Nov 4ac1047) and drawn with the same cut and the same view as 941af54. Every number is in
// docs/DECISIONS.md, E6_TECHNICAL_REPORT.md, rover2_fea.json or rover2_pivot.json. All calculated: nothing is built.
// "clash" (28 Dec 2026, evening, waiting for the owner's approval): product/rover/E6_MANUFACTURING.md and E6_MAKE_OR_BUY.md, at FIX_COMMIT.
import armsBefore from "./img/e6-arms-nov25.webp";
import armsNow from "./img/e6-arms-now.webp";
import cornerBefore from "./img/e6-corner-nov25.webp";
import cornerNow from "./img/e6-corner-now.webp";
import pivot1 from "./img/e6-pivot-nov25.webp";
import pivot2 from "./img/e6-pivot-nov29.webp";
import pivot3 from "./img/e6-pivot-nov30.webp";
import pivot4 from "./img/e6-pivot-now.webp";
import barAfter from "./img/e6-bar-after.webp";
import barBefore from "./img/e6-bar-before.webp";
import capAfter from "./img/e6-cap-after.webp";
import capBefore from "./img/e6-cap-before.webp";
import { fileLink } from "./decisions";

const FIX_COMMIT = "1ac6719";
const fixLink = (path) => `https://github.com/SaladinIART/salbotics-explorer/blob/${FIX_COMMIT}/${path}`;
const decision = (anchor) => fileLink(`docs/DECISIONS.md#${anchor}`);

export const assemblyIntro =
  "Three parts of the robot didn't work the way I first drew them, and two checks found screws and parts that couldn't be fitted. The older " +
  "versions below are redrawn from the project's saved CAD, from the same angle as today's design, so the change is easy to see.";

export const assembly = [
  {
    id: "arms",
    title: "The arms: flat plates became bolted box tubes",
    evidence: "fea",
    layout: "wide",
    views: [
      {
        src: armsBefore, width: 1100, height: 504, label: "25 Nov: didn't work",
        alt: "CAD of the first arms: three flat plates, each wheel bracket a single bent plate with a window cut in it.",
        dots: [[1, 62, 21], [2, 91, 36]],
      },
      {
        src: armsNow, width: 1100, height: 491, label: "Today",
        alt: "CAD of today's arms: box tubes bolted between plates, and wheel brackets with side walls.",
        dots: [[1, 61, 26], [2, 92, 27]],
      },
    ],
    legend: ["Rear arm: one flat plate, then a box tube between bolted plates.", "Wheel bracket: one bend, then side walls that make it a channel."],
    failed:
      "At three times the robot's weight, the rear arm bent 12 mm. The rear wheel bracket reached 226 MPa, and its limit is 96.5.",
    why:
      "The wheels sit further out than the arms, so every load twists the arm as well as bending it. A flat plate is weak in twist. The " +
      "windows I had cut to save weight left strips only 10 mm wide.",
    tried:
      "Bent edges along the plates. They had to stop at the pivots, which is exactly where the load is highest, and the stress there " +
      "rose to between 150 and 250 MPa.",
    changed:
      "The brackets got side walls and a second row of bolts. The arms became aluminium box tubes, bolted between plates. There is no " +
      "welding. The rear arm now bends 2.0 mm, on a robot that is about 50 % heavier than the first one checked.",
    honest:
      "I replaced a limit here, after the arms had failed it. Parts may bend 1 mm at most. The new arms still bent more, and making them stiffer meant more " +
      "weight. But that limit was a stand-in: what matters is that moving parts never touch. So for the arms I now check the gaps themselves. Each must stay " +
      "at least 3 mm wide under load, and the smallest is 3.82 mm. Every other part keeps the 1 mm limit. The stress limit didn't move for any part, even " +
      "though the rear arm goes over it when I add a sideways push. Decision 7 covers that.",
    lesson: "Shape beats thickness. A closed box resists twist far better than a flat plate of the same metal.",
    proof: [
      { label: "Decision D-035, box tubes", href: decision("d-035-2026-11-26-box-tube-arms-with-bolted-sandwich-joints-owner") },
      { label: "Decision D-036, the rule I changed", href: decision("d-036-2026-11-26-clearance-based-deflection-limit-for-the-tube-arms-owner") },
    ],
  },
  {
    id: "pivot",
    title: "The main pivot: four versions in one week",
    evidence: "calculated",
    layout: "grid",
    views: [
      {
        src: pivot1, width: 700, height: 718, label: "25 Nov: no way through",
        alt: "Cut through the first pivot: a solid 8 mm pin holds both arms.",
        dots: [[1, 45, 27], [2, 57, 48], [3, 39, 57.5]],
      },
      {
        src: pivot2, width: 700, height: 718, label: "29 Nov: bearings too small",
        alt: "Cut through the second pivot: a hollow tube with thin bearings under each arm.",
        dots: [[1, 43, 32], [2, 57, 39], [3, 51, 57.5]],
      },
      {
        src: pivot3, width: 700, height: 718, label: "30 Nov: the clamp would rock",
        alt: "Cut through the third pivot: thicker bearings, and a thin clamp block moved inside the body.",
        dots: [[1, 26, 31], [2, 50, 38], [3, 51, 57.5]],
      },
      {
        src: pivot4, width: 700, height: 718, label: "Today",
        alt: "Cut through today's pivot: larger bearings spread wider, and a tall clamp post reaching up to the lid.",
        dots: [[1, 20, 14], [2, 53, 36], [3, 51, 57.5]],
      },
    ],
    legend: [
      "Block that holds the pivot to the body.",
      "Ball bearings under the rear arm (yellow) and front arm (blue-green).",
      "The pivot: a solid pin, then a hollow tube for the cables.",
    ],
    failed:
      "First, the cables had no safe way out to the arms: the best outside route left 0.34 mm where I ask for 3. A hollow pivot solved that, but its thin " +
      "bearings would have carried 1,647 N each, against a rating of about 838 N.",
    why:
      "I had drawn the arms first and the cables afterwards. Then the bearings, which an AI tool had suggested, were accepted without checking their " +
      "rating or the sideways tilt of the arm.",
    tried:
      "Thicker bearings, with the clamp block moved inside the body. That almost passed with straight loads, and failed with a sideways push. The block was also only " +
      "10 mm thick with one small bolt: it could resist 7.6 N·m of rocking, and up to 35 was expected.",
    changed:
      "Larger bearings, spread wider, and a 20 mm post that is fixed to the wall, the floor and the lip under the lid. Two larger bolts clamp it. It now resists about 64 N·m " +
      "against 44 in the worst case.",
    honest:
      "It wasn't free. The robot became 16 mm wider, and the new pivots, hubs and wheel joints added about 1.4 kg.",
    lesson: "Fixing one part moves the problem to the next one. After each change, follow the load all the way to the body again.",
    proof: [
      { label: "Decision D-039, every version and its numbers", href: decision("d-039-2026-11-29-cables-cross-the-arm-pivot-through-a-hollow-pivot-shaft-owner-grill-at-cp-h3") },
      { label: "The pivot sums", href: fileLink("sim/out/rover2_pivot.json") },
    ],
  },
  {
    id: "corner",
    title: "The steering corner: the best fix had no room",
    evidence: "fea",
    layout: "pair",
    views: [
      {
        src: cornerBefore, width: 560, height: 1064, label: "25 Nov: too flexible",
        alt: "Cut through the first steering corner: a 4 mm bent plate and two thin bearings touching each other.",
        dots: [[1, 18.5, 76], [2, 31, 66], [3, 48, 48]],
      },
      {
        src: cornerNow, width: 560, height: 1064, label: "Today",
        alt: "Cut through today's steering corner: a 7 mm bent plate and two larger bearings with a spacer between them.",
        dots: [[1, 18.5, 76], [2, 31, 66], [3, 48, 42]],
      },
    ],
    legend: [
      "Bent plate that carries the motor and wheel: 4 mm, then 7 mm.",
      "Inside of the bend. The tyre leaves no room here.",
      "Steering bearings: side by side, then larger and spaced apart.",
    ],
    failed: "The plate that carries the wheel bent 2.9 mm, and I allow 1. Its bearings had less than half the strength they needed.",
    why: "The motor and wheel hang below a single bend, so a push on the tyre tries to open that bend like a hinge.",
    tried:
      "Bent edges, which went over the stress limit where they ended (139 MPa against 96.5). Then a bolted brace across the bend, the textbook answer. " +
      "It couldn't be built: the tyre fills that corner.",
    changed:
      "A thicker plate, 6 mm and later 7. It now bends 0.62 mm. The bearings are larger and have a spacer between them, because distance resists tilt better " +
      "than size alone.",
    honest: "I chose the brace on 3 December and dropped it the same day. A note from 26 November already said there was no room for one.",
    lesson: "Check the space before the sums. The strongest shape is useless if the wheel is already there.",
    proof: [
      { label: "Decision D-043, and why the brace was dropped", href: decision("d-043-2026-12-03-restore-10--headroom-on-the-three-tightest-checks-owner-grill") },
      { label: "The stress results", href: fileLink("cad/rover/out/rover2_fea.json") },
    ],
  },
  {
    id: "screws",
    title: "Every part fitted. Some of the screws didn't.",
    evidence: "cad-checked",
    failed:
      "In the first drawings, screws were only holes. On 19 November I had all 396 screws, nuts, washers and pins drawn as real parts. Several couldn't be fitted.",
    table: [
      ["Lock bolts ran into the steering bearings.", "Their holes moved 3 mm further out."],
      ["Screw heads under a bracket would hit the turning wheel plate.", "Countersunk screws, flush with the surface."],
      ["A nut under the servo plate couldn't be reached with any tool.", "Threads cut in the plate, with the screws put in from above."],
      ["The servo has four mounting holes. Its plate had two.", "Four holes."],
      ["A retaining clip cut into the angle sensor's cover.", "A clip one size smaller."],
    ],
    changed:
      "Then every screw was checked with a straight key, and every nut with a socket, at the step where it's fitted. That changed the build order: three groups of " +
      "parts now go together on the bench first, because nobody could reach them later.",
    honest: "The check uses a straight tool in a computer model. A real hand, holding a real part, will find more.",
    lesson: "A drawing shows where a part ends up. Assembly also needs a path to get there, and room for the tool.",
    proof: [
      { label: "The build order and how parts are located", href: fileLink("product/rover/E6_ASSEMBLY_DATUMS.md") },
      { label: "The hardware list", href: fileLink("product/rover/E6_HARDWARE.md") },
    ],
  },
  {
    id: "clash",
    title: "The clash check passed. Two parts were still in the same place.",
    evidence: "cad-checked",
    layout: "wide",
    views: [
      {
        src: capBefore, width: 1020, height: 624, label: "Sensor cap, before",
        alt: "Cut through the bogie pivot: the base of the printed cap overlaps the outer ball bearing, marked in red.",
        dots: [],
      },
      {
        src: capAfter, width: 1020, height: 624, label: "Sensor cap, after",
        alt: "The same cut: the cap's base is hollowed out over the bearing, with a small gap.",
        dots: [],
      },
      {
        src: barBefore, width: 1020, height: 597, label: "Balance bar bolt, before",
        alt: "Cut through the balance bar's pivot bolt: it goes through solid metal in the deck and bracket, and through the cap's roof, marked in red.",
        dots: [],
      },
      {
        src: barAfter, width: 1020, height: 597, label: "Balance bar bolt, after",
        alt: "The same cut: a hole in the deck, a thread in the bracket, and a taller cap with room for the magnet and the sensor board.",
        dots: [],
      },
    ],
    legend: ["Red: two parts in the same place.", "Orange: printed sensor caps. Blue: the bearings, and the balance bar."],
    note: "Cuts through the CAD.",
    failed:
      "My clash check moves the arms through 315 positions, and it found nothing. Then I compared every part with every other part, once, at rest. A " +
      "printed cap ran 1 mm into a bearing, on both sides. A pivot bolt went through solid metal: I had never drawn its holes.",
    why:
      "The check compared only parts that move against each other. The cap and the bearing sit on the same arm, so they were never compared. For the " +
      "bolt, I had told the check to ignore a bolt inside its own parts. That also hid that the holes were missing.",
    table: [
      ["The cap ran into the bearing, after I had moved the bearing for strength.", "The cap is hollowed out over it."],
      ["No hole in the deck for the balance bar's bolt.", "A hole, also in the cutting file."],
      ["The bracket had no holes and was in no cutting file.", "Five threads, and its own file."],
      ["The bolt stood in the roof of its sensor cap.", "A taller cap that follows the bolt."],
      ["The body tray's 3D shape was invalid.", "Repaired, with the same volume."],
      ["66 countersunk screws, but no countersinks.", "Cut in the CAD and marked in the cutting files."],
    ],
    changed: "Every pair of parts is now compared each time the CAD is built, and the build fails if two of them overlap without a stated reason.",
    honest:
      "Finding these took half a minute of computing. I had relied on the larger check for weeks. And one risk is still open: the 7 mm plate that carries " +
      "each wheel may be bent too tightly. A supplier's table asks for a radius of about 10.5 mm, and I drew 7. A workshop has to answer that before " +
      "any metal is cut.",
    lesson: "A check only finds what it looks at. Ask what it skips before you trust it.",
    proof: [
      { label: "Each problem, before and after", href: fixLink("product/rover/E6_MANUFACTURING.md") },
      { label: "Which process for which part, and what to buy", href: fixLink("product/rover/E6_MAKE_OR_BUY.md") },
    ],
  },
];
