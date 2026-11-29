// Hand-drawn SVG explainers for the /space page. Colours come from CSS custom properties so they
// match the rest of the site. Every diagram has a title and a text description for screen readers.

export function SolarDiagram() {
  return (
    <svg className="space-svg" viewBox="0 0 560 300" role="img" aria-labelledby="solar-t solar-d">
      <title id="solar-t">How a solar-powered rover gets electricity</title>
      <desc id="solar-d">
        Sunlight hits the solar panel, which makes electricity during the day. Electricity runs the rover and charges
        a battery for the night. Dust on the panel blocks light, and wind can blow it clean.
      </desc>
      <defs>
        <marker id="arrow-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="svg-accent-fill" />
        </marker>
      </defs>
      {/* Sun */}
      <circle cx="60" cy="60" r="30" className="svg-sun" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1={60 + 36 * Math.cos((a * Math.PI) / 180)}
          y1={60 + 36 * Math.sin((a * Math.PI) / 180)}
          x2={60 + 46 * Math.cos((a * Math.PI) / 180)}
          y2={60 + 46 * Math.sin((a * Math.PI) / 180)}
          className="svg-sun-ray"
        />
      ))}
      <text x="60" y="122" textAnchor="middle" className="svg-label">Sunlight</text>
      <text x="60" y="138" textAnchor="middle" className="svg-small">less than half of Earth's</text>
      {/* rays to panel */}
      <line x1="100" y1="70" x2="215" y2="105" className="svg-ray" markerEnd="url(#arrow-s)" />
      <line x1="95" y1="90" x2="210" y2="125" className="svg-ray" markerEnd="url(#arrow-s)" />
      {/* Panel */}
      <g transform="translate(220 90) skewX(-18)">
        <rect width="130" height="54" rx="3" className="svg-panel" />
        {[1, 2, 3, 4].map((i) => (
          <line key={i} x1={i * 26} y1="0" x2={i * 26} y2="54" className="svg-panel-grid" />
        ))}
        <line x1="0" y1="27" x2="130" y2="27" className="svg-panel-grid" />
        {[[18, 10], [60, 38], [96, 16], [110, 44], [40, 22]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" className="svg-dust" />
        ))}
      </g>
      <text x="275" y="78" textAnchor="middle" className="svg-label">Solar panel</text>
      <text x="275" y="166" textAnchor="middle" className="svg-small">dust (brown dots) blocks light</text>
      {/* to battery */}
      <line x1="275" y1="176" x2="275" y2="208" className="svg-wire" markerEnd="url(#arrow-s)" />
      <rect x="235" y="212" width="80" height="40" rx="6" className="svg-box" />
      <rect x="315" y="224" width="6" height="16" rx="1" className="svg-box" />
      <text x="275" y="237" textAnchor="middle" className="svg-label">Battery</text>
      <text x="275" y="270" textAnchor="middle" className="svg-small">stores energy for the night</text>
      {/* to loads */}
      <line x1="330" y1="232" x2="388" y2="232" className="svg-wire" markerEnd="url(#arrow-s)" />
      <rect x="392" y="182" width="150" height="100" rx="8" className="svg-box" />
      <text x="467" y="204" textAnchor="middle" className="svg-label">Rover uses it for</text>
      {["wheels and arm", "computer and radio", "heaters (most at night)"].map((t, i) => (
        <text key={t} x="406" y={228 + i * 18} className="svg-small">• {t}</text>
      ))}
      {/* wind */}
      <path d="M380 70 q 20 -12 40 0 t 40 0" className="svg-wind" />
      <path d="M392 90 q 20 -12 40 0 t 40 0" className="svg-wind" />
      <text x="470" y="60" className="svg-small">wind gusts</text>
      <text x="470" y="74" className="svg-small">can clean it</text>
    </svg>
  );
}

export function NuclearDiagram() {
  return (
    <svg className="space-svg" viewBox="0 0 560 300" role="img" aria-labelledby="rtg-t rtg-d">
      <title id="rtg-t">How an MMRTG nuclear power source works</title>
      <desc id="rtg-d">
        Plutonium-238 fuel stays hot as it decays, giving about 2,000 watts of heat. Thermocouples sit between the hot
        fuel and the cold fins; the temperature difference produces about 110 watts of electricity. Leftover heat is
        piped to keep the rover warm.
      </desc>
      <defs>
        <marker id="arrow-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="svg-accent-fill" />
        </marker>
      </defs>
      {/* fins */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={40 + i * 26} y="40" width="8" height="200" rx="2" className="svg-fin" />
      ))}
      {/* body */}
      <rect x="52" y="70" width="180" height="140" rx="16" className="svg-box" />
      {/* fuel */}
      <rect x="102" y="102" width="80" height="76" rx="10" className="svg-fuel" />
      <text x="142" y="134" textAnchor="middle" className="svg-label svg-on-dark">Pu-238</text>
      <text x="142" y="152" textAnchor="middle" className="svg-small svg-on-dark">4.8 kg fuel</text>
      {/* thermocouple ring */}
      <rect x="86" y="88" width="112" height="104" rx="14" className="svg-tc" />
      <text x="142" y="230" textAnchor="middle" className="svg-small">thermocouples between hot fuel and cold fins</text>
      <text x="142" y="30" textAnchor="middle" className="svg-small">fins shed heat into the cold Martian air</text>
      {/* outputs */}
      <line x1="236" y1="120" x2="330" y2="120" className="svg-wire" markerEnd="url(#arrow-n)" />
      <text x="282" y="110" textAnchor="middle" className="svg-label">~110 W</text>
      <text x="282" y="138" textAnchor="middle" className="svg-small">electricity</text>
      <line x1="236" y1="180" x2="330" y2="180" className="svg-heat" markerEnd="url(#arrow-n)" />
      <text x="282" y="170" textAnchor="middle" className="svg-label">spare heat</text>
      <text x="282" y="198" textAnchor="middle" className="svg-small">piped round the rover</text>
      <rect x="336" y="92" width="196" height="120" rx="8" className="svg-box" />
      <text x="434" y="116" textAnchor="middle" className="svg-label">Rover</text>
      {["charges 2 batteries (900 W peaks)", "runs day and night", "works in dust storms and winter", "keeps instruments warm"].map(
        (t, i) => (
          <text key={t} x="350" y={140 + i * 18} className="svg-small">• {t}</text>
        ),
      )}
      <text x="280" y="268" textAnchor="middle" className="svg-small">
        About 2,000 W of heat in, about 110 W of electricity out (about 6%), falling a few percent a year.
      </text>
    </svg>
  );
}

export function MomTrajectory() {
  // Six nested ellipses share a perigee at Earth (left focus) and grow outward.
  const orbits = [70, 95, 120, 150, 180, 210];
  return (
    <svg className="space-svg space-svg-wide" viewBox="0 0 640 280" role="img" aria-labelledby="mom-t mom-d">
      <title id="mom-t">Mangalyaan's route to Mars</title>
      <desc id="mom-d">
        The PSLV rocket put the probe into an oval orbit around Earth. Six burns at the lowest point stretched the orbit
        bigger each time. A seventh burn on 30 November 2013 sent it on a 298-day curve to Mars, where a braking burn on
        24 September 2014 let Mars capture it.
      </desc>
      <defs>
        <marker id="arrow-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="svg-accent-fill" />
        </marker>
      </defs>
      {/* Earth orbit raising */}
      {orbits.map((a, i) => (
        <ellipse
          key={a}
          cx={60 + a * 0.62}
          cy="150"
          rx={a * 0.62}
          ry={22 + i * 9}
          className={i === orbits.length - 1 ? "svg-orbit svg-orbit-last" : "svg-orbit"}
        />
      ))}
      <circle cx="56" cy="150" r="14" className="svg-earth" />
      <text x="56" y="190" textAnchor="middle" className="svg-label">Earth</text>
      <text x="56" y="206" textAnchor="middle" className="svg-small">5 Nov 2013</text>
      <text x="150" y="56" textAnchor="middle" className="svg-small">6 burns raise the orbit</text>
      <text x="150" y="70" textAnchor="middle" className="svg-small">(Nov 2013)</text>
      {/* transfer */}
      <path d="M70 160 C 260 300, 470 260, 575 120" className="svg-transfer" markerEnd="url(#arrow-m)" />
      <text x="330" y="244" textAnchor="middle" className="svg-label">298-day cruise</text>
      <text x="330" y="260" textAnchor="middle" className="svg-small">7th burn, 30 Nov 2013</text>
            {/* Mars */}
      <ellipse cx="585" cy="105" rx="40" ry="22" className="svg-orbit svg-orbit-last" />
      <circle cx="585" cy="105" r="12" className="svg-mars" />
      <text x="570" y="30" textAnchor="middle" className="svg-label">Mars orbit</text>
      <text x="570" y="46" textAnchor="middle" className="svg-small">captured 24 Sep 2014</text>
      <text x="570" y="62" textAnchor="middle" className="svg-small">(engine test 22 Sep)</text>
    </svg>
  );
}
