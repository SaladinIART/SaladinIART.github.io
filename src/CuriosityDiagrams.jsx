// Salbotics illustrations for the Curiosity section. Colours come from CSS classes in styles.css.

// Marker positions along the descent path; order matches edlEvents in spaceCuriosity.js.
const edlPoints = [
  [50, 46],
  [150, 96],
  [250, 136],
  [305, 160],
  [365, 190],
  [470, 240],
  [545, 268],
  [612, 286],
  [668, 298],
];

export function EdlDiagram({ events }) {
  const path = `M20 30 C 140 80, 260 130, 330 170 S 560 270, 668 298`;
  return (
    <svg className="space-svg space-svg-wide" viewBox="0 0 720 340" role="img" aria-labelledby="edl-t edl-d">
      <title id="edl-t">Curiosity's entry, descent and landing sequence</title>
      <desc id="edl-d">
        A curve falls from the top of the Martian atmosphere to the ground in about seven minutes. Numbered points
        mark: {events.map((event, index) => `${index + 1}, ${event.label}`).join("; ")}.
      </desc>
      {/* phase bands */}
      <rect x="10" y="10" width="285" height="300" className="svg-band svg-band-1" />
      <rect x="295" y="10" width="170" height="300" className="svg-band svg-band-2" />
      <rect x="465" y="10" width="245" height="300" className="svg-band svg-band-3" />
      <text x="24" y="28" className="svg-small svg-strong">Hypersonic entry (about 4 min)</text>
      <text x="305" y="28" className="svg-small svg-strong">Parachute (~2 min)</text>
      <text x="475" y="28" className="svg-small svg-strong">Rockets and sky crane (under 1 min)</text>
      {/* ground */}
      <path d="M10 310 L710 310" className="svg-ground" />
      <text x="700" y="328" textAnchor="end" className="svg-small">Gale crater floor</text>
      <text x="18" y="328" className="svg-small">top of atmosphere ~125 km → ground</text>
      {/* trajectory */}
      <path d={path} className="svg-transfer" />
      {/* capsule with plasma */}
      <g transform="translate(70 48) rotate(25)">
        <path d="M-16 -10 L16 -10 L10 10 L-10 10 Z" className="svg-box" />
        <path d="M-18 10 Q0 22 18 10" className="svg-heat-glow" />
      </g>
      {/* parachute */}
      <g transform="translate(330 110)">
        <path d="M-26 0 Q0 -30 26 0 Z" className="svg-chute" />
        <line x1="-26" y1="0" x2="-4" y2="34" className="svg-line" />
        <line x1="26" y1="0" x2="4" y2="34" className="svg-line" />
        <line x1="0" y1="-1" x2="0" y2="34" className="svg-line" />
        <path d="M-8 34 L8 34 L5 44 L-5 44 Z" className="svg-box" />
      </g>
      {/* sky crane */}
      <g transform="translate(600 216)">
        <rect x="-22" y="-8" width="44" height="12" rx="3" className="svg-box" />
        {[-16, 16].map((x) => (
          <path key={x} d={`M${x - 3} 4 L${x + 3} 4 L${x} 14 Z`} className="svg-flame" />
        ))}
        <line x1="-10" y1="4" x2="-10" y2="42" className="svg-line" />
        <line x1="10" y1="4" x2="10" y2="42" className="svg-line" />
        <rect x="-16" y="42" width="32" height="10" rx="2" className="svg-panel" />
        <circle cx="-11" cy="55" r="3.5" className="svg-wheel" />
        <circle cx="0" cy="55" r="3.5" className="svg-wheel" />
        <circle cx="11" cy="55" r="3.5" className="svg-wheel" />
      </g>
      {/* numbered markers */}
      {edlPoints.slice(0, events.length).map(([x, y], index) => (
        <g key={events[index].key}>
          <circle cx={x} cy={y} r="11" className="svg-marker" />
          <text x={x} y={y + 4} textAnchor="middle" className="svg-marker-text">
            {index + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function CommsDiagram() {
  return (
    <svg className="space-svg" viewBox="0 0 560 290" role="img" aria-labelledby="comms-t comms-d">
      <title id="comms-t">How commands and data travel between Earth and Curiosity</title>
      <desc id="comms-d">
        The team on Earth sends the day's plan through the Deep Space Network directly to the rover, or through the
        MRO orbiter. The rover does the work, then sends its data up to orbiters such as MRO and Mars Odyssey during an
        afternoon pass. The orbiters forward the data to Earth, where the team studies it and writes the next plan.
      </desc>
      <defs>
        <marker id="arrow-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="svg-accent-fill" />
        </marker>
      </defs>
      {/* Earth */}
      <circle cx="80" cy="190" r="42" className="svg-earth" />
      <text x="80" y="252" textAnchor="middle" className="svg-label">Earth</text>
      <text x="80" y="268" textAnchor="middle" className="svg-small">team plans overnight</text>
      {/* Mars and rover */}
      <circle cx="470" cy="200" r="38" className="svg-mars" />
      <rect x="444" y="142" width="52" height="15" rx="3" className="svg-box" />
      <circle cx="452" cy="161" r="4" className="svg-wheel" />
      <circle cx="470" cy="161" r="4" className="svg-wheel" />
      <circle cx="488" cy="161" r="4" className="svg-wheel" />
      <text x="470" y="258" textAnchor="middle" className="svg-label">Curiosity</text>
      <text x="470" y="274" textAnchor="middle" className="svg-small">runs the plan on its own</text>
      {/* orbiter */}
      <g transform="translate(380 76)">
        <rect x="-11" y="-7" width="22" height="14" rx="2" className="svg-box" />
        <rect x="-40" y="-4" width="27" height="8" className="svg-panel" />
        <rect x="13" y="-4" width="27" height="8" className="svg-panel" />
      </g>
      <text x="380" y="34" textAnchor="middle" className="svg-label">Relay orbiters</text>
      <text x="380" y="50" textAnchor="middle" className="svg-small">MRO, Mars Odyssey and others</text>
      {/* 1 uplink */}
      <path d="M125 198 C 230 245, 340 245, 432 172" className="svg-wire" markerEnd="url(#arrow-c)" />
      <text x="282" y="262" textAnchor="middle" className="svg-small svg-strong">1 · Plan sent up by the Deep Space Network</text>
      <text x="282" y="277" textAnchor="middle" className="svg-small">(Martian morning, or via MRO overnight)</text>
      {/* 2 rover to orbiter */}
      <path d="M462 136 L398 90" className="svg-ray" markerEnd="url(#arrow-c)" />
      <text x="446" y="106" className="svg-small svg-strong">2 · Data up</text>
      <text x="446" y="120" className="svg-small">(afternoon pass)</text>
      {/* 3 orbiter to Earth */}
      <path d="M338 74 C 240 56, 150 86, 110 148" className="svg-wire" markerEnd="url(#arrow-c)" />
      <text x="205" y="58" textAnchor="middle" className="svg-small svg-strong">3 · Forwarded to Earth</text>
      <text x="275" y="160" textAnchor="middle" className="svg-small">radio delay: 3 to 22 minutes each way</text>
    </svg>
  );
}
