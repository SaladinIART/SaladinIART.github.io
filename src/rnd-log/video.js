// Explorer 6: one minute of the simulated robot. Owner approved the video and this text on 31 Dec 2026.
//
// The shapes are the CAD of 29 Dec 2026 and the motion was recorded from the simulator at SIM_COMMIT, with the robot's own software
// deciding. Nothing here is measured. The word "SIMULATED" is in every frame of the video itself.

import file from "./img/e6-simulated.mp4";
import poster from "./img/e6-simulated.webp";

const SIM_COMMIT = "3a9152b";
const link = (path) => `https://github.com/SaladinIART/salbotics-explorer/blob/${SIM_COMMIT}/${path}`;

export const video = {
  file,
  poster,
  width: 1280,
  height: 720,
  title: "Watch it move, in the simulator",
  intro:
    "57 seconds, no sound. The shapes come from the CAD. A script plays the driver, and the robot's own software decides how to " +
    "carry out each command, and when to refuse. The ground, the weight and the grip are computed, so this shows what the " +
    "software does. It doesn't prove how a real robot will behave.",
  scenes: [
    { at: "0:03", text: "Driving. All six wheels are driven, and the four at the corners steer." },
    { at: "0:16", text: "A block 5 cm high lies ahead. The driver keeps asking for forward, and the robot stops about 6 cm before it." },
    { at: "0:24", text: "A 20° ramp, shown 2x faster. It slows down near the top, because a ramp top can look like a drop." },
    { at: "0:36", text: "Drawing a map of a made-up flat with the optional lidar module, shown 5x faster." },
  ],
  missing:
    "What happens after an emergency stop on a slope: the robot rolls away. That is the most serious open problem in the design.",
  missingLink: { label: "Read that decision", href: "#decision-emergency-stop" },
  proof: [
    { label: "Every stop for low things and edges", href: link("product/rover/E6_LOOKOUT_CHECKS.md") },
    { label: "The map tests", href: link("product/rover/E6_MAP_PACK.md") },
    { label: "Run the simulator yourself", href: link("sim/sil/README.md") },
  ],
};
