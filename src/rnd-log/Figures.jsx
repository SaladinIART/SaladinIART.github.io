// Original diagrams for the R&D Log, drawn from the numbers in content.js.
import mapLive from "./img/e6-map-live.webp";
import mapModule from "./img/e6-map-module.webp";

const C = {
  ink: "var(--navy)",
  soft: "var(--ink-soft)",
  line: "var(--line-2)",
  teal: "var(--teal)",
  tealDeep: "var(--teal-deep)",
  mist: "var(--teal-mist)",
  amber: "var(--amber)",
  fail: "oklch(56% 0.15 28)",
  failMist: "oklch(94% 0.03 28)",
};

const text = (x, y, value, extra = {}) => (
  <text x={x} y={y} fill={C.ink} fontSize="17" fontFamily="var(--sans)" textAnchor="middle" {...extra}>
    {value}
  </text>
);

// One pivot in section, to scale (3.4 px per mm). Two bearings on a 25 mm hollow shaft.
function PivotSection({ cx, cy, outer, width, spacing, colour }) {
  const s = 3.4;
  const inner = 12.5 * s;
  const ring = outer * s - inner;
  const half = (spacing * s) / 2;
  const w = width * s;
  return (
    <g>
      <rect x={cx - 95} y={cy - inner} width="190" height={inner * 2} fill="var(--paper-2)" stroke={C.soft} />
      <line x1={cx - 108} x2={cx + 108} y1={cy} y2={cy} stroke={C.soft} strokeDasharray="9 4 2 4" />
      {[-half, half].map((offset) => (
        <g key={offset} fill={colour} stroke={C.ink} strokeWidth="1.2">
          <rect x={cx + offset - w / 2} y={cy - inner - ring} width={w} height={ring} />
          <rect x={cx + offset - w / 2} y={cy + inner} width={w} height={ring} />
        </g>
      ))}
      <g stroke={C.ink} strokeWidth="1.4">
        <line x1={cx - half} x2={cx - half} y1={cy - 82} y2={cy - 96} />
        <line x1={cx + half} x2={cx + half} y1={cy - 82} y2={cy - 96} />
        <line x1={cx - half} x2={cx + half} y1={cy - 91} y2={cy - 91} />
      </g>
    </g>
  );
}

export function BearingFigure() {
  return (
    <figure className="evidence-figure rnd-figure">
      <svg viewBox="0 0 460 620" role="img" aria-labelledby="rnd-bearing-t rnd-bearing-d">
        <title id="rnd-bearing-t">Two versions of the main pivot, side by side</title>
        <desc id="rnd-bearing-d">
          The first hollow-shaft version has two thin bearings 4 mm apart and fails. The second has two larger bearings 10 mm apart
          and passes with a margin of 1.58 against a rule of 1.5.
        </desc>
        {text(115, 34, "First hollow shaft", { fontWeight: 600, fontSize: 19 })}
        {text(345, 34, "2 Dec", { fontWeight: 600, fontSize: 19 })}
        {text(115, 68, "4 mm apart")}
        {text(345, 68, "10 mm apart")}
        <PivotSection cx={115} cy={172} outer={16} width={4} spacing={4} colour={C.failMist} />
        <PivotSection cx={345} cy={172} outer={21} width={9} spacing={10} colour={C.mist} />
        {text(115, 282, "32 mm bearings", { fill: C.soft, fontSize: 15 })}
        {text(345, 282, "42 mm bearings", { fill: C.soft, fontSize: 15 })}
        <line x1="24" x2="436" y1="312" y2="312" stroke={C.line} />

        {text(24, 344, "Front main pivot, per bearing", { textAnchor: "start", fontWeight: 600 })}

        {text(24, 380, "First hollow shaft: load 1,647 N", { textAnchor: "start", fontSize: 15 })}
        <rect x="24" y="390" width={1647 * 0.092} height="20" rx="3" fill={C.fail} />
        {text(24, 434, "Its rating: about 838 N", { textAnchor: "start", fontSize: 15 })}
        <rect x="24" y="444" width={838 * 0.092} height="20" rx="3" fill={C.soft} />

        {text(24, 500, "2 Dec: load 2,714 N (stricter check)", { textAnchor: "start", fontSize: 15 })}
        <rect x="24" y="510" width={2714 * 0.092} height="20" rx="3" fill={C.teal} />
        {text(24, 554, "Its rating: 4,300 N, margin 1.58", { textAnchor: "start", fontSize: 15 })}
        <rect x="24" y="564" width={4300 * 0.092} height="20" rx="3" fill={C.soft} />
      </svg>
      <figcaption>
        My diagram; bearings and shaft diameter to scale. The two loads come from different checks: the first from the smaller
        load model with no sideways push, the second from the stricter rule. Calculated; ratings from distributor
        listings.
      </figcaption>
    </figure>
  );
}

// Knee angle ruler, +14 to +24 degrees.
export function EndpointFigure() {
  const x = (deg) => 40 + (deg - 14) * 38;
  const ticks = [14.2, 16.2, 18.2, 20.2, 22.2];
  return (
    <figure className="evidence-figure rnd-figure">
      <svg viewBox="0 0 460 330" role="img" aria-labelledby="rnd-end-t rnd-end-d">
        <title id="rnd-end-t">Where the check stopped, and where the knee stops</title>
        <desc id="rnd-end-d">
          A ruler of knee angle. Calculated points every 2 degrees end at 22.2 degrees with 77.8 newtons. The knee
          travels on to 23.6 degrees, where the force is 80.4 newtons.
        </desc>
        {text(40, 34, "Knee angle, upper end of travel", { textAnchor: "start", fontWeight: 600 })}
        <rect x={x(22.2)} y="118" width={x(23.6) - x(22.2)} height="64" fill={C.failMist} />
        <line x1="24" x2={x(23.6)} y1="150" y2="150" stroke={C.ink} strokeWidth="2.5" />
        <line x1={x(23.6)} x2={x(23.6)} y1="112" y2="188" stroke={C.fail} strokeWidth="4" />
        {ticks.map((deg) => (
          <g key={deg}>
            <circle cx={x(deg)} cy="150" r="7" fill={C.teal} />
            {text(x(deg), 186, `${deg}°`, { fontSize: 14, fill: C.soft, dx: deg === 22.2 ? -8 : 0 })}
          </g>
        ))}
        {text(x(22.2) - 8, 106, "Last point checked", { textAnchor: "end", fontSize: 15 })}
        {text(x(22.2) - 8, 86, "77.8 N", { textAnchor: "end", fontWeight: 600 })}
        {text(438, 220, "Real end of travel: 23.6°", { textAnchor: "end", fontSize: 15, fill: C.fail })}
        {text(438, 244, "80.4 N", { textAnchor: "end", fontWeight: 600, fill: C.fail })}
        <line x1="24" x2="436" y1="268" y2="268" stroke={C.line} />
        {text(24, 300, "Now: a point every 0.1°, and always both ends.", { textAnchor: "start", fontSize: 15 })}
      </svg>
      <figcaption>My diagram, angle to scale. 18 November 2026 design. Calculated.</figcaption>
    </figure>
  );
}

// What the floor sensor gets back at a ramp top and at a stair. Same picture until the robot is close.
export function EdgeFigure() {
  const robot = (x) => (
    <g>
      <rect x={x} y="86" width="74" height="28" rx="5" fill="var(--paper-2)" stroke={C.ink} strokeWidth="1.6" />
      <circle cx={x + 16} cy="126" r="14" fill={C.ink} />
      <circle cx={x + 58} cy="126" r="14" fill={C.ink} />
    </g>
  );
  const rays = (x) => (
    <g stroke={C.teal} strokeWidth="2" fill="none">
      <line x1={x + 74} y1="96" x2={x + 96} y2="140" />
      <line x1={x + 74} y1="96" x2={x + 122} y2="140" />
      <line x1={x + 74} y1="96" x2={x + 205} y2="152" stroke={C.fail} strokeDasharray="6 5" />
    </g>
  );
  return (
    <figure className="evidence-figure rnd-figure rnd-edge">
      <svg viewBox="0 0 640 262" role="img" aria-labelledby="rnd-edge-t rnd-edge-d">
        <title id="rnd-edge-t">A ramp top and a stair, as the floor sensor sees them</title>
        <desc id="rnd-edge-d">
          Two side views. On the left the floor bends down into a ramp, on the right it ends at a stair. In both, the near beams
          find floor and the far beam finds nothing, so from a distance the two look the same.
        </desc>
        {text(150, 28, "Top of a ramp", { fontWeight: 600, fontSize: 19 })}
        {text(480, 28, "Top of a stair", { fontWeight: 600, fontSize: 19 })}
        <path d="M10 140 H162 L300 190" fill="none" stroke={C.ink} strokeWidth="3" />
        <path d="M340 140 H492 V206 H630" fill="none" stroke={C.ink} strokeWidth="3" />
        {robot(24)}
        {robot(354)}
        {rays(24)}
        {rays(354)}
        {text(238, 118, "nothing", { fill: C.fail, fontSize: 16 })}
        {text(568, 118, "nothing", { fill: C.fail, fontSize: 16 })}
        {text(320, 244, "From here both read the same: near floor, then nothing.", { fontSize: 17 })}
      </svg>
      <figcaption>
        My diagram, not to scale. In the simulator the software was unsure from about 245 mm before a real edge, and sure at
        about 97 mm.
      </figcaption>
    </figure>
  );
}

// The battery tray from above with the three packs, to scale (1.4 px per mm). Tray 124 x 80 mm inside.
export function BatteryFigure() {
  const s = 1.4;
  const x0 = 14;
  const tray = (y) => <rect x={x0} y={y} width={124 * s} height={80 * s} fill="var(--paper-2)" stroke={C.ink} strokeWidth="2" />;
  const pack = (x, y, w, h, fill) => (
    <rect x={x0 + x * s} y={y} width={w * s} height={h * s} rx="4" fill={fill} stroke={C.ink} strokeWidth="1.3" />
  );
  const label = (y, name, first, second, firstOk, secondOk) => (
    <g>
      {text(236, y + 30, name, { textAnchor: "start", fontWeight: 600, fontSize: 19 })}
      {text(236, y + 62, first, { textAnchor: "start", fill: firstOk ? C.tealDeep : C.fail })}
      {text(236, y + 88, second, { textAnchor: "start", fill: secondOk ? C.tealDeep : C.fail })}
    </g>
  );
  return (
    <figure className="evidence-figure rnd-figure rnd-edge" style={{ maxWidth: "29rem" }}>
      <svg viewBox="0 0 460 412" role="img" aria-labelledby="rnd-batt-t rnd-batt-d">
        <title id="rnd-batt-t">Three battery packs in the same tray, seen from above</title>
        <desc id="rnd-batt-d">
          The welded pack of six cells fits and has a protection board. The 3000 mAh hobby pack fits beside the controller's own
          battery but has no protection board. The 5200 mAh hobby pack is about 2 cm longer than the tray.
        </desc>
        {tray(14)}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>{pack(6.5 + i * 18.5, 14 + 7.5 * s, 18.5, 65, C.mist)}</g>
        ))}
        {label(14, "Welded, six cells", "Fits", "Protection board", true, true)}
        {tray(150)}
        {pack(12, 150 + 2 * s, 100, 32, C.amber)}
        {pack(23.5, 150 + 37 * s, 77, 41, "var(--paper)")}
        {text(x0 + 62 * s, 226, "controller's", { fontSize: 15 })}
        {text(x0 + 62 * s, 244, "battery", { fontSize: 15 })}
        {label(150, "Hobby, 3000 mAh", "Fits", "No protection board", true, false)}
        {tray(286)}
        {pack(2, 286 + 17 * s, 145, 45, C.amber)}
        <line x1={x0 + 124 * s} x2={x0 + 124 * s} y1="296" y2="388" stroke={C.fail} strokeWidth="3" />
        {label(286, "Hobby, 5200 mAh", "About 2 cm too long", "No protection board", false, false)}
      </svg>
      <figcaption>
        My diagram, to scale: the battery tray from above. Pack sizes from the seller's pages, tray and cells from the CAD. The
        welded pack still has to be made, and no pack has been tried in a real tray.
      </figcaption>
    </figure>
  );
}

export function AnnotatedPicture({ image, points }) {
  return (
    <figure className="evidence-figure rnd-annotated">
      <div className="rnd-picture">
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
        {points.map((point, index) => (
          <span
            className="rnd-dot"
            aria-hidden="true"
            key={point.text}
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
          >
            {index + 1}
          </span>
        ))}
      </div>
      <figcaption>
        <ol className="rnd-legend">
          {points.map((point) => (
            <li key={point.text}>{point.text}</li>
          ))}
        </ol>
        <p>{image.caption}</p>
      </figcaption>
    </figure>
  );
}

// The live map from the simulator, and the module in the CAD.
export function MapFigure() {
  const views = [
    {
      src: mapLive, width: 804, height: 626, label: "The map it draws, simulated",
      alt: "Map of a simulated flat: black walls, white floor, grey where it hasn't looked. A blue path ends at an arrow, and an orange path runs beside it.",
    },
    {
      src: mapModule, width: 1000, height: 660, label: "The module, in the CAD",
      alt: "CAD picture of the six-wheel robot with a small orange housing on its deck and a dark round lidar on top.",
    },
  ];
  return (
    <figure className="evidence-figure rnd-figure rnd-assembly">
      <div className="rnd-views rnd-views-wide">
        {views.map((view) => (
          <div className="rnd-view" key={view.label}>
            <p>{view.label}</p>
            <div className="rnd-picture">
              <img src={view.src} alt={view.alt} width={view.width} height={view.height} loading="lazy" decoding="async" />
            </div>
          </div>
        ))}
      </div>
      <figcaption>
        Blue is the robot's path by the map, orange its path by the wheels alone. Red dots are the lidar's last look around. The flat is made
        up. In the CAD picture, the module is the small orange box with the dark lidar on top. Not photos.
      </figcaption>
    </figure>
  );
}
