import { useEffect, useState } from "react";
import {
  advances,
  agencies,
  marsNow,
  roadmapRange,
  roverDistance,
  rovers,
  signalDelay,
  spaceHero,
  spaceMeta,
  spacePhotos,
  spaceReferences,
  spaceStats,
  timelineRange,
} from "./spaceData";
import {
  budgets,
  extraReferences,
  films,
  impact,
  malaysia,
  malaysiaPhoto,
  mangalyaan,
  momPhoto,
  powerPhoto,
  roverPhotos,
  roverPower,
} from "./spaceExtra";
import { MomTrajectory, NuclearDiagram, SolarDiagram } from "./SpaceDiagrams";
import { curiosityChallenges, curiosityOps, curiosityReferences, curiositySop, edlEvents } from "./spaceCuriosity";
import { CommsDiagram, EdlExplorer } from "./CuriosityDiagrams";
import {
  aiOps,
  artemis,
  atlas,
  china,
  firstSteps,
  glossary,
  guideReferences,
  learnNext,
  logistics,
  missionClock,
  rockScience,
  staysOnMars,
} from "./spaceGuide";
import { outlook, outlookReferences } from "./spaceOutlook";

const allReferences = [...spaceReferences, ...extraReferences, ...curiosityReferences, ...guideReferences, ...outlookReferences];

const toc = [
  { id: "overview", label: "Overview" },
  { id: "first-steps", label: "From Sputnik to Sojourner" },
  { id: "rovers", label: "Mars rovers" },
  { id: "power", label: "How rovers get power" },
  { id: "mars-now", label: "Mars right now" },
  { id: "mission-clock", label: "The Mars mission clock" },
  { id: "curiosity", label: "Curiosity: launch to landing" },
  { id: "curiosity-ops", label: "Curiosity at work" },
  { id: "challenges", label: "Engineering challenges" },
  { id: "stays-on-mars", label: "What stays on Mars" },
  { id: "mangalyaan", label: "India's Mangalyaan" },
  { id: "advances", label: "2026's big advances" },
  { id: "outlook", label: "2027 and beyond" },
  { id: "artemis", label: "Artemis and the Moon" },
  { id: "logistics", label: "How SpaceX changed logistics" },
  { id: "ai-ops", label: "AI in space operations" },
  { id: "agencies", label: "Space agencies" },
  { id: "china", label: "China's programme" },
  { id: "atlas", label: "Space agency atlas" },
  { id: "budgets", label: "Budgets" },
  { id: "malaysia", label: "Malaysia (MYSA)" },
  { id: "impact", label: "Impact on society" },
  { id: "films", label: "Films to watch" },
  { id: "learn-next", label: "What to learn next" },
  { id: "glossary", label: "Glossary" },
  { id: "references", label: "References" },
];

function Refs({ ids }) {
  if (!ids?.length) return null;
  return (
    <sup className="space-refs">
      {ids.map((id, index) => (
        <span key={id}>
          {index > 0 && ","}
          <a href={`#ref-${id}`} aria-label={`Source ${id}`}>
            {id}
          </a>
        </span>
      ))}
    </sup>
  );
}

// Fetches one photo's address and credit at view time. Photos marked `commons` come from Wikimedia
// Commons (ESA, ISRO, CNSA and other open-licence images); the rest come from NASA's Image and Video
// Library. If the source is unreachable the figure is left out (or replaced by `fallback`), so the page
// never shows a broken image.
const stripTags = (html = "") => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

async function loadCommons(photo) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo" +
    "&iiprop=url|extmetadata&iiurlwidth=1280&iiextmetadatafilter=Artist|LicenseShortName|LicenseUrl" +
    `&titles=${encodeURIComponent(`File:${photo.commons}`)}`;
  const json = await fetch(url).then((response) => (response.ok ? response.json() : null));
  const info = Object.values(json?.query?.pages ?? {})[0]?.imageinfo?.[0];
  if (!info?.thumburl) return null;
  const meta = info.extmetadata ?? {};
  return {
    src: info.thumburl,
    thumb: info.thumburl,
    by: photo.credit || stripTags(meta.Artist?.value).slice(0, 90) || "Unknown author",
    license: stripTags(meta.LicenseShortName?.value),
    licenseUrl: meta.LicenseUrl?.value,
    page: info.descriptionurl,
    via: "Wikimedia Commons",
  };
}

async function loadNasa(photo) {
  const url =
    "https://images-api.nasa.gov/search?media_type=image&page_size=5" +
    `&year_start=${photo.yearStart}&q=${encodeURIComponent(photo.query)}`;
  const json = await fetch(url).then((response) => (response.ok ? response.json() : null));
  const hit = json?.collection?.items?.find((entry) => entry.links?.[0]?.href && entry.data?.[0]);
  if (!hit) return null;
  const data = hit.data[0];
  return {
    src: hit.links[0].href.replace("~thumb", "~medium"),
    thumb: hit.links[0].href,
    by: `NASA${data.center ? ` / ${data.center}` : ""}, “${data.title}”`,
    page: `https://images.nasa.gov/details/${encodeURIComponent(data.nasa_id)}`,
    via: "NASA Image and Video Library",
  };
}

function SpacePhoto({ photo, caption, className = "", fallback = null }) {
  const [item, setItem] = useState(null);
  const key = photo.commons || `${photo.query}|${photo.yearStart}`;

  useEffect(() => {
    let cancelled = false;
    (photo.commons ? loadCommons(photo) : loadNasa(photo))
      .then((result) => {
        if (result && !cancelled) setItem(result);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (!item) return fallback;
  const text = caption ?? photo.caption;
  return (
    <figure className={`space-photo ${className}`}>
      <img
        src={item.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          if (event.currentTarget.src !== item.thumb) event.currentTarget.src = item.thumb;
        }}
      />
      <figcaption>
        {text && <span>{text} </span>}
        <span className="space-credit">
          Image: {item.by}
          {item.license && (
            <>
              ,{" "}
              {item.licenseUrl ? (
                <a href={item.licenseUrl} rel="noopener noreferrer">
                  {item.license}
                </a>
              ) : (
                item.license
              )}
            </>
          )}
          , via{" "}
          <a href={item.page} rel="noopener noreferrer">
            {item.via}
          </a>
          .
        </span>
      </figcaption>
    </figure>
  );
}

function Toc() {
  const [active, setActive] = useState(toc[0].id);

  useEffect(() => {
    const sections = toc.map((entry) => document.getElementById(entry.id)).filter(Boolean);
    if (!("IntersectionObserver" in window) || sections.length === 0) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="space-toc" aria-label="On this page">
      <p className="space-toc-title">On this page</p>
      <ol>
        {toc.map((entry) => (
          <li key={entry.id}>
            <a href={`#${entry.id}`} aria-current={active === entry.id ? "true" : undefined}>
              {entry.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="space-section" aria-labelledby={`${id}-title`}>
      <p className="sec-label">{label}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function StatTiles({ stats }) {
  return (
    <ul className="space-stats">
      {stats.map((stat) => (
        <li key={stat.label}>
          <strong>{stat.value}</strong>
          <span>
            {stat.label}
            <Refs ids={stat.refs} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const pct = (value, { start, end }) => `${(((value - start) / (end - start)) * 100).toFixed(2)}%`;

function AxisTicks({ range, step }) {
  const ticks = [];
  for (let year = range.start; year < range.end; year += step) ticks.push(year);
  return (
    <div className="space-axis" aria-hidden="true">
      {ticks.map((year) => (
        <span key={year} style={{ left: pct(year, range) }}>
          {year}
        </span>
      ))}
    </div>
  );
}

const stateLabel = { active: "Working", ended: "Mission ended", planned: "Planned" };

function RoverTimeline() {
  return (
    <figure className="space-figure" aria-labelledby="rover-timeline-title">
      <figcaption id="rover-timeline-title" className="space-figure-title">
        Every rover on Mars and its moons, 1997 to the 2030s
      </figcaption>
      <div className="space-legend" aria-hidden="true">
        <span><i className="swatch swatch-active" /> Working</span>
        <span><i className="swatch swatch-ended" /> Mission ended</span>
        <span><i className="swatch swatch-planned" /> Planned</span>
      </div>
      <div className="space-gantt">
        <AxisTicks range={timelineRange} step={5} />
        {rovers.map((rover) => {
          const width = Math.max(((rover.to - rover.from) / (timelineRange.end - timelineRange.start)) * 100, 1.2);
          return (
            <div className="space-gantt-row" key={rover.name}>
              <div className="space-gantt-name">
                <strong>{rover.name}</strong>
                <span>{rover.agency}</span>
              </div>
              <div className="space-gantt-track">
                <span
                  className={`space-bar space-bar-${rover.state}`}
                  style={{ left: pct(rover.from, timelineRange), width: `${width.toFixed(2)}%` }}
                  title={`${rover.name}: ${stateLabel[rover.state]}`}
                />
                <span
                  className={`space-bar-label ${rover.state === "planned" ? "space-bar-label-before" : ""}`}
                  style={
                    rover.state === "planned"
                      ? { right: `calc(100% - ${pct(rover.from, timelineRange)})` }
                      : { left: pct(rover.to, timelineRange) }
                  }
                >
                  {stateLabel[rover.state]}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="space-figure-note">
        Bars run from landing to last contact, or to today for rovers still working.
        <Refs ids={[5, 16, 18]} />
      </p>
    </figure>
  );
}

// A small drawn rover for cards whose rover has no NASA photo (planned or non-NASA rovers).
function RoverSketch({ name }) {
  return (
    <figure className="space-photo space-sketch">
      <svg viewBox="0 0 240 120" role="img" aria-label={`Simple drawing of the ${name} rover`}>
        <rect x="40" y="38" width="150" height="34" rx="6" className="svg-box" />
        <rect x="58" y="20" width="114" height="14" rx="3" className="svg-panel" />
        <line x1="170" y1="38" x2="190" y2="12" className="svg-wire" />
        <circle cx="194" cy="10" r="6" className="svg-box" />
        {[60, 115, 170].map((x) => (
          <g key={x}>
            <line x1={x} y1="72" x2={x} y2="88" className="svg-wire" />
            <circle cx={x} cy="96" r="12" className="svg-wheel" />
          </g>
        ))}
        <line x1="10" y1="110" x2="230" y2="110" className="svg-ground" />
      </svg>
      <figcaption>
        <span className="space-credit">Illustration: Salbotics.</span>
      </figcaption>
    </figure>
  );
}

function RoverCards() {
  return (
    <ul className="space-card-grid space-rover-grid">
      {rovers.map((rover) => {
        const photoKey = rover.name === "Spirit" || rover.name === "Opportunity" ? "Spirit / Opportunity" : rover.name;
        const photo = roverPhotos[rover.name] || roverPhotos[photoKey];
        const powerRow = roverPower.rows.find((row) => row.name === photoKey);
        return (
          <li className="space-card" key={rover.name}>
            {photo ? (
              <SpacePhoto photo={photo} className="space-card-photo" fallback={<RoverSketch name={rover.name} />} />
            ) : (
              <RoverSketch name={rover.name} />
            )}
            <span className="space-card-head">
              <strong>{rover.name}</strong>
              <span className={`space-chip space-chip-${rover.state}`}>{stateLabel[rover.state]}</span>
            </span>
            <span className="space-card-meta">
              {rover.agency} · {rover.site}
            </span>
            <span className="space-card-body">
              {rover.note}
              <Refs ids={rover.refs} />
            </span>
            {powerRow && (
              <span className={`space-power-tag space-power-${powerRow.source}`}>
                {powerRow.source === "nuclear" ? "Nuclear" : "Solar"} · {powerRow.mass.toLocaleString()} kg ·{" "}
                {powerRow.power}
                <Refs ids={powerRow.refs} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function HorizontalBars({ title, rows, valueOf, labelOf, note, refs, barClass }) {
  const max = Math.max(...rows.map(valueOf));
  return (
    <figure className="space-figure">
      <figcaption className="space-figure-title">{title}</figcaption>
      <ul className="space-hbars">
        {rows.map((row) => (
          <li key={row.name}>
            <span className="space-hbar-name">{row.name}</span>
            <span className="space-hbar-track">
              <span
                className={`space-hbar ${barClass ? barClass(row) : ""}`}
                style={{ width: `${Math.max((valueOf(row) / max) * 100, 0.8).toFixed(2)}%` }}
                title={`${row.name}: ${labelOf(row)}`}
              />
            </span>
            <span className="space-hbar-value">{labelOf(row)}</span>
          </li>
        ))}
      </ul>
      {note && (
        <p className="space-figure-note">
          {note}
          <Refs ids={refs} />
        </p>
      )}
    </figure>
  );
}

function Roadmap() {
  return (
    <figure className="space-figure" aria-labelledby="roadmap-title">
      <figcaption id="roadmap-title" className="space-figure-title">
        Key milestones by agency, 2026 to 2031
      </figcaption>
      <div className="space-legend" aria-hidden="true">
        <span><i className="dot dot-done" /> Happened in 2026</span>
        <span><i className="dot" /> Planned</span>
      </div>
      <div className="space-roadmap">
        <AxisTicks range={roadmapRange} step={1} />
        {agencies.map((agency) => (
          <div className="space-roadmap-row" key={agency.name}>
            <strong className="space-roadmap-name">{agency.name}</strong>
            <ol className="space-roadmap-track">
              {agency.milestones.map((milestone) => (
                <li
                  key={milestone.label}
                  className={milestone.done ? "done" : ""}
                  style={{ left: pct(milestone.year, roadmapRange) }}
                >
                  <span className="space-roadmap-label">
                    {milestone.label}
                    <span className="visually-hidden">
                      {milestone.done ? " (done)" : " (planned)"}, {Math.floor(milestone.year)}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p className="space-figure-note">
        Planned dates often slip. Each is the latest date in the sources listed under each agency below.
      </p>
    </figure>
  );
}

function BudgetTrend({ series }) {
  const max = Math.max(...series.rows.map((row) => row.value));
  return (
    <figure className="space-figure space-trend">
      <figcaption className="space-figure-title">
        {series.name} <span className="space-trend-unit">({series.unit})</span>
        <Refs ids={series.refs} />
      </figcaption>
      <ol className="space-columns">
        {series.rows.map((row) => (
          <li key={row.year} title={`${series.name} ${row.year}: ${row.value} ${series.unit}${row.note ? `, ${row.note}` : ""}`}>
            <span className="space-col-value">{row.value}</span>
            <span className="space-col-track">
              <span
                className={`space-col ${row.projected ? "space-col-projected" : ""}`}
                style={{ height: `${((row.value / max) * 100).toFixed(1)}%` }}
              />
            </span>
            <span className="space-col-year">{row.year}</span>
          </li>
        ))}
      </ol>
      {series.rows.some((row) => row.note) && (
        <p className="space-figure-note">
          {series.rows
            .filter((row) => row.note)
            .map((row) => `${row.year}: ${row.note}`)
            .join(" · ")}
        </p>
      )}
    </figure>
  );
}

function OrbitSketch() {
  return (
    <svg className="space-svg space-svg-small" viewBox="0 0 320 200" role="img" aria-labelledby="orbit-t orbit-d">
      <title id="orbit-t">Why an orbit works</title>
      <desc id="orbit-d">
        A ball thrown slowly falls to the ground nearby. Thrown faster it lands further away. At orbital speed the ground
        curves away as fast as it falls, so it keeps going around Earth.
      </desc>
      <circle cx="160" cy="260" r="150" className="svg-earth" />
      <circle cx="160" cy="260" r="190" className="svg-orbit svg-orbit-last" />
      <path d="M160 70 Q 190 72 205 117" className="svg-ray svg-nofill" />
      <path d="M160 70 Q 240 75 262 150" className="svg-ray svg-nofill" />
      <circle cx="160" cy="70" r="6" className="svg-marker" />
      <text x="150" y="88" textAnchor="end" className="svg-small svg-strong">launch point</text>
      {[
        [207, 104, "1"],
        [268, 138, "2"],
        [304, 128, "3"],
      ].map(([x, y, n]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="8" className="svg-marker" />
          <text x={x} y={y + 3.5} textAnchor="middle" className="svg-marker-text">
            {n}
          </text>
        </g>
      ))}
      <text x="6" y="18" className="svg-small">1 · too slow: falls back nearby</text>
      <text x="6" y="33" className="svg-small">2 · faster: lands further away</text>
      <text x="6" y="48" className="svg-small svg-strong">3 · orbital speed: keeps falling</text>
      <text x="6" y="61" className="svg-small svg-strong">{"    "}all the way round Earth</text>
    </svg>
  );
}

function EnergyBudget({ budget }) {
  const scale = 150;
  return (
    <figure className="space-figure">
      <figcaption className="space-figure-title">{budget.title}</figcaption>
      <div className="space-budget">
        {budget.plans.map((plan) => {
          const total = plan.parts.reduce((sum, part) => sum + part.wh, 0);
          return (
            <div className="space-budget-row" key={plan.name}>
              <span className="space-budget-name">
                {plan.name} <em>{total} Wh</em>
              </span>
              <span className="space-budget-track">
                {plan.parts.map((part) => (
                  <span
                    key={part.label}
                    className={`space-budget-part space-budget-${part.kind || "use"}`}
                    style={{ width: `${((part.wh / scale) * 100).toFixed(2)}%` }}
                    title={`${part.label}: ${part.wh} Wh`}
                  >
                    {part.wh}
                  </span>
                ))}
                <span className="space-budget-limit" style={{ left: `${((budget.capacity / scale) * 100).toFixed(2)}%` }}>
                  <span>{budget.capacity} Wh available</span>
                </span>
              </span>
              <span className="space-budget-legend">
                {plan.parts.map((part, i) => (
                  <span key={part.label}>
                    <i className={`space-budget-${part.kind || "use"}`} /> {part.label} {part.wh} Wh{i < plan.parts.length - 1 ? " +" : ""}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
      <p className="space-figure-note">{budget.question}</p>
    </figure>
  );
}

function OutlookChip({ flying }) {
  return (
    <span className={`space-chip space-chip-${flying ? "active" : "planned"}`}>{flying ? "On its way" : "Target"}</span>
  );
}

function OutlookDates({ items, chips = false }) {
  return (
    <ol className="space-mini-timeline space-mini-wide space-outlook-dates">
      {items.map((item) => (
        <li key={item.title}>
          <span className="space-mini-year">{item.when}</span>
          <span>
            <strong className="space-mini-title">{item.title}.</strong> {chips && <OutlookChip flying={item.flying} />}{" "}
            {item.body}
            <Refs ids={item.refs} />
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function SpacePage() {
  return (
    <div id="top" className="space-page">
      <div className="space-layout">
        <aside className="space-aside">
          <Toc />
        </aside>
        <div className="space-main">
          <div id="overview" className="space-hero hero">
            <div className="space-split">
              <div>
                <p className="kicker">{spaceHero.kicker}</p>
                <h1>{spaceHero.title}</h1>
                <p className="sub">{spaceHero.sub}</p>
                <p className="space-updated">Last updated {spaceMeta.updated}. <a href="#outlook">See what is planned for 2027 and beyond</a>.</p>
              </div>
              <SpacePhoto photo={spacePhotos.hero} />
            </div>
            <StatTiles stats={spaceStats} />
          </div>

          <Section id="first-steps" label={firstSteps.label} title={firstSteps.title}>
            <p className="sec-intro">{firstSteps.intro}</p>
            <div className="space-split">
              <ol className="space-mini-timeline">
                {firstSteps.moments.map((moment) => (
                  <li key={moment.title}>
                    <span className="space-mini-year">{moment.year}</span>
                    <span>
                      <strong className="space-mini-title">{moment.title}</strong> {moment.body}
                      <Refs ids={moment.refs} />
                    </span>
                  </li>
                ))}
              </ol>
              <div className="space-stack">
                <figure className="space-figure">
                  <figcaption className="space-figure-title">Why a satellite does not fall down</figcaption>
                  <div className="space-svg-wrap">
                    <OrbitSketch />
                  </div>
                  <p className="space-figure-note">
                    {firstSteps.orbitNote}
                    <Refs ids={firstSteps.orbitRefs} />
                  </p>
                </figure>
                <ul className="space-type-grid">
                  {firstSteps.missionTypes.map((type) => (
                    <li key={type.name}>
                      <strong>{type.name}</strong>
                      <span>{type.body}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section id="rovers" label="mars rovers" title="From a small 1997 pioneer to car-sized labs.">
            <p className="sec-intro">
              A rover is a mobile robot geologist. It drives to rocks scientists pick from orbit and Earth-based
              images, then photographs, zaps, drills or scoops them. Because commands take minutes to arrive, modern
              rovers plan short drives for themselves and stop if something looks wrong.
              <Refs ids={[5, 20]} />
            </p>
            <RoverTimeline />
            <RoverCards />
            <h3 className="space-subhead">{rockScience.title}</h3>
            <ul className="space-card-grid space-rock-grid">
              {rockScience.items.map((item) => (
                <li className="space-card" key={item.rover}>
                  <span className="space-card-meta">{item.rover}</span>
                  <strong className="space-card-title">{item.question}</strong>
                  <span className="space-card-body">
                    {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
            <div className="space-two-col">
              <HorizontalBars
                title="Rover mass (kg)"
                rows={roverPower.rows}
                valueOf={(row) => row.mass}
                labelOf={(row) => `${row.mass.toLocaleString()} kg`}
                barClass={(row) => (row.source === "nuclear" ? "space-hbar-nuclear" : "")}
                note="Darker bars are nuclear-powered. The two heaviest rovers are the two that use nuclear power."
                refs={[23, 24, 25, 27, 28, 29]}
              />
              <HorizontalBars
                title={roverDistance.title}
                rows={roverDistance.rows}
                valueOf={(row) => row.value}
                labelOf={(row) => `${row.value} km`}
                note={roverDistance.note}
                refs={[5, 6]}
              />
            </div>
          </Section>

          <Section id="power" label={roverPower.label} title={roverPower.title}>
            <div className="space-split">
              <p className="sec-intro">{roverPower.intro}</p>
              <SpacePhoto photo={powerPhoto} />
            </div>
            <div className="space-two-col space-diagrams">
              <figure className="space-figure">
                <figcaption className="space-figure-title">{roverPower.solar.title}</figcaption>
                <div className="space-svg-wrap">
                  <SolarDiagram />
                </div>
                <ul className="space-bullets">
                  {roverPower.solar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="space-figure-note">
                  Sources
                  <Refs ids={roverPower.solar.refs} />
                </p>
              </figure>
              <figure className="space-figure">
                <figcaption className="space-figure-title">{roverPower.nuclear.title}</figcaption>
                <div className="space-svg-wrap">
                  <NuclearDiagram />
                </div>
                <ul className="space-bullets">
                  {roverPower.nuclear.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="space-figure-note">
                  Sources
                  <Refs ids={roverPower.nuclear.refs} />
                </p>
              </figure>
            </div>
            <p className="space-callout">
              {roverPower.heaters}
              <Refs ids={roverPower.heatersRefs} />
            </p>
          </Section>

          <Section id="mars-now" label={marsNow.label} title={marsNow.title}>
            <div className="space-split">
              <div className="sec-intro">
                {marsNow.paragraphs.map((paragraph) => (
                  <p key={paragraph.text}>
                    {paragraph.text}
                    <Refs ids={paragraph.refs} />
                  </p>
                ))}
              </div>
              <div className="space-stack">
                <SpacePhoto photo={spacePhotos.mars} />
                <HorizontalBars
                  title={signalDelay.title}
                  rows={signalDelay.rows}
                  valueOf={(row) => row.seconds}
                  labelOf={(row) => row.label}
                  note={signalDelay.note}
                  refs={[20, 21]}
                />
              </div>
            </div>
          </Section>

          <Section id="mission-clock" label={missionClock.label} title={missionClock.title}>
            <p className="sec-intro">{missionClock.intro}</p>
            <ol className="space-chain space-chain-4">
              {missionClock.stages.map((stage) => (
                <li key={stage.title}>
                  <strong>{stage.title}</strong>
                  <em className="space-chain-time">{stage.time}</em>
                  <span>
                    {stage.body}
                    <Refs ids={stage.refs} />
                  </span>
                </li>
              ))}
            </ol>
            <p className="space-callout">
              {missionClock.note}
              <Refs ids={missionClock.noteRefs} />
            </p>
          </Section>

          <Section id="curiosity" label={curiositySop.label} title={curiositySop.title}>
            <p className="sec-intro">
              {curiositySop.intro}
              <Refs ids={curiositySop.introRefs} />
            </p>
            <StatTiles stats={curiositySop.stats} />
            <ol className="space-phases">
              {curiositySop.phases.map((phase) => (
                <li key={phase.id} className="space-phase">
                  <span className="space-phase-step">{phase.step}</span>
                  <span className="space-phase-when">{phase.when}</span>
                  <strong>{phase.title}</strong>
                  <span className="space-card-body">
                    {phase.body}
                    <Refs ids={phase.refs} />
                  </span>
                  <ul className="space-checks">
                    {phase.checks.map((check) => (
                      <li key={check}>{check}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <figure className="space-figure">
              <figcaption className="space-figure-title">Entry, descent and landing: the "seven minutes of terror"</figcaption>
              <p className="space-figure-note space-edl-hint">
                Tap a numbered stage, use the slider or arrow keys, or press Play to step through the landing.
              </p>
              <EdlExplorer events={edlEvents} Refs={Refs} />
              <p className="space-figure-note">
                Not to scale; heights and timings are approximate. Illustration: Salbotics, from the sources listed.
              </p>
            </figure>
          </Section>

          <Section id="curiosity-ops" label={curiosityOps.label} title={curiosityOps.title}>
            <p className="sec-intro">
              {curiosityOps.intro}
              <Refs ids={curiosityOps.introRefs} />
            </p>
            <div className="space-split">
              <figure className="space-figure">
                <figcaption className="space-figure-title">How plans and data travel</figcaption>
                <div className="space-svg-wrap">
                  <CommsDiagram />
                </div>
                <p className="space-figure-note">Illustration: Salbotics.</p>
              </figure>
              <div className="space-figure">
                <p className="space-figure-title">The daily planning loop</p>
                <ol className="space-steps space-steps-tight">
                  {curiosityOps.loop.map((step) => (
                    <li key={step.title}>
                      <strong>{step.title}</strong>
                      <span>{step.body}</span>
                    </li>
                  ))}
                </ol>
                <p className="space-figure-note">
                  Then the loop starts again.
                  <Refs ids={curiosityOps.loopRefs} />
                </p>
              </div>
            </div>
            <h3 className="space-subhead">How an experiment runs, from target to result</h3>
            <ol className="space-chain">
              {curiosityOps.sampleChain.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.body}</span>
                </li>
              ))}
            </ol>
            <p className="space-figure-note">
              A full drill campaign takes several sols, built from the sol types below.
              <Refs ids={curiosityOps.sampleRefs} />
            </p>
            <ul className="space-soltypes">
              {curiosityOps.solTypes.map((type) => (
                <li key={type.name}>
                  <strong>{type.name}</strong> {type.body}
                </li>
              ))}
            </ul>
            <h3 className="space-subhead">The ten science instruments</h3>
            <ul className="space-card-grid space-instrument-grid">
              {curiosityOps.instruments.map((instrument) => (
                <li className="space-card" key={instrument.name}>
                  <strong className="space-card-title">{instrument.name}</strong>
                  <span className="space-card-body">{instrument.what}</span>
                </li>
              ))}
            </ul>
            <p className="space-figure-note">
              Several instruments come from outside the US, so Curiosity is an international lab.
              <Refs ids={curiosityOps.instrumentsRefs} />
            </p>
          </Section>

          <Section id="challenges" label={curiosityChallenges.label} title={curiosityChallenges.title}>
            <p className="sec-intro">{curiosityChallenges.intro}</p>
            <ul className="space-card-grid space-challenge-grid">
              {curiosityChallenges.items.map((item, index) => (
                <li className="space-card space-challenge" key={item.title}>
                  <span className="space-challenge-num">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="space-card-title">{item.title}</strong>
                  <span className="space-challenge-row">
                    <em>Problem</em>
                    {item.problem}
                  </span>
                  <span className="space-challenge-row space-challenge-fix">
                    <em>How it was solved</em>
                    {item.solution}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="stays-on-mars" label={staysOnMars.label} title={staysOnMars.title}>
            <ul className="space-card-grid space-rock-grid">
              {staysOnMars.items.map((item) => (
                <li className="space-card" key={item.title}>
                  <strong className="space-card-title">{item.title}</strong>
                  <span className="space-card-body">
                    {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="mangalyaan" label={mangalyaan.label} title={mangalyaan.title}>
            <p className="sec-intro">
              {mangalyaan.intro}
              <Refs ids={mangalyaan.refs} />
            </p>
            <figure className="space-figure">
              <figcaption className="space-figure-title">The route: climb around Earth, then coast to Mars</figcaption>
              <div className="space-svg-wrap">
                <MomTrajectory />
              </div>
              <p className="space-figure-note">
                Not to scale. Illustration: Salbotics, from ISRO and Wikipedia mission data.
                <Refs ids={mangalyaan.refs} />
              </p>
            </figure>
            <div className="space-split">
              <ol className="space-steps">
                {mangalyaan.steps.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <span>{step.body}</span>
                  </li>
                ))}
              </ol>
              <div className="space-stack">
                <SpacePhoto photo={momPhoto} />
                <StatTiles stats={mangalyaan.facts.map((fact) => ({ ...fact, refs: mangalyaan.refs }))} />
                <p className="space-callout">
                  {mangalyaan.after}
                  <Refs ids={mangalyaan.refs} />
                </p>
              </div>
            </div>
          </Section>

          <Section id="advances" label={advances.label} title={advances.title}>
            <div className="space-split space-split-wide">
              <ol className="space-advances">
                {advances.items.map((item) => (
                  <li key={item.title}>
                    <span className="lab-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>
                      {item.body}
                      <Refs ids={item.refs} />
                    </p>
                    <p className="space-why">
                      <strong>Why it matters:</strong> {item.why}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="space-stack space-sticky">
                <SpacePhoto photo={spacePhotos.hera} />
                <SpacePhoto photo={spacePhotos.idefix} />
              </div>
            </div>
          </Section>

          <Section id="outlook" label={outlook.label} title={outlook.title}>
            <p className="sec-intro">{outlook.intro}</p>
            <h3 className="space-subhead">{outlook.newsTitle}</h3>
            <OutlookDates items={outlook.news} />
            <h3 className="space-subhead">{outlook.yearTitle}</h3>
            <ul className="space-outlook-legend">
              {outlook.legend.map((entry) => (
                <li key={entry.text}>
                  <OutlookChip flying={entry.flying} /> {entry.text}
                </li>
              ))}
            </ul>
            <OutlookDates items={outlook.year} chips />
            <h3 className="space-subhead">{outlook.undatedTitle}</h3>
            <ul className="space-card-grid space-rock-grid">
              {outlook.undated.map((item) => (
                <li className="space-card" key={item.title}>
                  <strong className="space-card-title">{item.title}</strong>
                  <span className="space-card-body">
                    {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="space-subhead">{outlook.beyondTitle}</h3>
            <ul className="space-card-grid space-rock-grid">
              {outlook.beyond.map((group) => (
                <li className="space-card" key={`${group.year} ${group.theme}`}>
                  <span className="space-outlook-year">{group.year}</span>
                  <strong className="space-card-title">{group.theme}</strong>
                  <ul className="space-outlook-list">
                    {group.items.map((item) => (
                      <li key={item.text}>
                        {item.text}
                        <Refs ids={item.refs} />
                        {item.flying && (
                          <>
                            {" "}
                            <OutlookChip flying />
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="space-callout">
              {outlook.baseNote}
              <Refs ids={outlook.baseRefs} />
            </p>
          </Section>

          <Section id="artemis" label={artemis.label} title={artemis.title}>
            <p className="sec-intro">
              {artemis.intro}
              <Refs ids={artemis.introRefs} />
            </p>
            <ol className="space-phases space-artemis">
              {artemis.steps.map((step) => (
                <li key={step.name} className={`space-phase space-phase-${step.state}`}>
                  <span className={`space-chip space-chip-${step.state === "done" ? "active" : "planned"}`}>
                    {step.state === "done" ? "Flown" : "Planned"}
                  </span>
                  <strong>{step.name}</strong>
                  <span className="space-card-body">
                    {step.body}
                    <Refs ids={step.refs} />
                  </span>
                </li>
              ))}
            </ol>
            <p className="space-callout">
              {artemis.robots}
              <Refs ids={artemis.robotsRefs} />
            </p>
          </Section>

          <Section id="logistics" label={logistics.label} title={logistics.title}>
            <ul className="space-card-grid space-rock-grid">
              {logistics.items.map((item) => (
                <li className="space-card" key={item.title}>
                  <strong className="space-card-title">{item.title}</strong>
                  <span className="space-card-body">
                    {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="space-callout">{logistics.takeaway}</p>
          </Section>

          <Section id="ai-ops" label={aiOps.label} title={aiOps.title}>
            <ul className="space-card-grid space-rock-grid">
              {aiOps.items.map((item) => (
                <li className="space-card" key={item.title}>
                  <span className="lab-tag space-tag">{item.tag}</span>
                  <strong className="space-card-title">{item.title}</strong>
                  <span className="space-card-body">
                    {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="agencies" label="space agencies" title="Where each major agency is now.">
            <p className="sec-intro">
              Five big government agencies run most deep-space exploration, with private companies such as SpaceX
              building more of the rockets and landers they use. Malaysia's MYSA is smaller and focused on satellites,
              law and a future launch site.
            </p>
            <Roadmap />
            <ul className="space-card-grid space-agency-grid">
              {agencies.map((agency) => (
                <li className="space-card" key={agency.name}>
                  <span className="space-card-head">
                    <strong>{agency.name}</strong>
                    <span className="space-card-meta">{agency.country}</span>
                  </span>
                  <span className="space-card-body">
                    {agency.now}
                    <Refs ids={agency.refs} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="china" label={china.label} title={china.title}>
            <ol className="space-mini-timeline space-mini-wide">
              {china.items.map((item) => (
                <li key={item.title}>
                  <span className="space-mini-year">CN</span>
                  <span>
                    <strong className="space-mini-title">{item.title}.</strong> {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ol>
            <p className="space-callout">
              {china.note}
              <Refs ids={china.noteRefs} />
            </p>
          </Section>

          <Section id="atlas" label={atlas.label} title={atlas.title}>
            <p className="sec-intro">{atlas.intro}</p>
            {atlas.regions.map((region) => (
              <div key={region.name} className="space-atlas-region">
                <h3 className="space-subhead">{region.name}</h3>
                <ul className="space-card-grid space-atlas-grid">
                  {region.agencies.map((agency) => (
                    <li className="space-card" key={agency.code}>
                      <span className="space-card-head">
                        <strong>{agency.code}</strong>
                        <span className="space-card-meta">{agency.country}</span>
                      </span>
                      <span className="space-chip space-atlas-area">{agency.area}</span>
                      <span className="space-card-body">
                        <span className="space-atlas-when">{agency.when}.</span> {agency.what}
                      </span>
                      <span className="space-why">
                        {agency.why}
                        <Refs ids={agency.refs} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="space-callout">{atlas.tip}</p>
          </Section>

          <Section id="budgets" label={budgets.label} title={budgets.title}>
            <p className="sec-intro">{budgets.intro}</p>
            <div className="space-split">
              <HorizontalBars
                title="Latest yearly space budget, US$ billion"
                rows={budgets.latest}
                valueOf={(row) => row.usd}
                labelOf={(row) => row.label}
                note="NASA FY2026 enacted; China 2024 estimate (no official figure); ESA 2026; Japan FY2026 whole-government; ISRO 2026-27 budget estimate. MYSA has no published total."
                refs={budgets.latest.flatMap((row) => row.refs)}
              />
              <div className="space-figure">
                <p className="space-figure-title">What the numbers mean</p>
                <ul className="space-bullets">
                  {budgets.latest.map((row) => (
                    <li key={row.name}>
                      <strong>{row.name}:</strong> {row.note}
                      <Refs ids={row.refs} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-three-col">
              {budgets.trends.map((series) => (
                <BudgetTrend series={series} key={series.name} />
              ))}
            </div>
            <p className="space-figure-note">Striped columns are requests or budget estimates, not money spent.</p>
            <h3 className="space-subhead">Outlook</h3>
            <ul className="space-bullets space-outlook">
              {budgets.outlook.map((item) => (
                <li key={item.text}>
                  {item.text}
                  <Refs ids={item.refs} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="malaysia" label={malaysia.label} title={malaysia.title}>
            <div className="space-split">
              <div>
                <p className="sec-intro">
                  {malaysia.intro}
                  <Refs ids={[37]} />
                </p>
                <ol className="space-mini-timeline">
                  {malaysia.timeline.map((entry) => (
                    <li key={entry.text}>
                      <span className="space-mini-year">{entry.year}</span>
                      <span>
                        {entry.text}
                        <Refs ids={entry.refs} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-stack">
                <SpacePhoto photo={malaysiaPhoto} />
                <p className="space-callout">
                  {malaysia.goals}
                  <Refs ids={malaysia.goalsRefs} />
                </p>
              </div>
            </div>
          </Section>

          <Section id="impact" label={impact.label} title={impact.title}>
            <StatTiles stats={impact.stats} />
            <ul className="space-card-grid">
              {impact.items.map((item) => (
                <li className="space-card" key={item.title}>
                  <strong className="space-card-title">{item.title}</strong>
                  <span className="space-card-body">
                    {item.body}
                    <Refs ids={item.refs} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="films" label={films.label} title={films.title}>
            <p className="sec-intro">{films.intro}</p>
            <div className="space-three-col">
              {films.groups.map((group) => (
                <div key={group.name}>
                  <h3 className="space-subhead">{group.name}</h3>
                  <ul className="space-film-list">
                    {group.items.map((film) => (
                      <li key={film.title}>
                        <a href={film.href} rel="noopener noreferrer">
                          {film.title}
                        </a>{" "}
                        <span className="space-film-meta">
                          ({film.year}, {film.by})
                        </span>
                        <span className="space-film-about">{film.about}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="space-figure-note">Titles link to their Wikipedia pages.</p>
          </Section>

          <Section id="learn-next" label={learnNext.label} title={learnNext.title}>
            <div className="space-split">
              <ol className="space-steps">
                {learnNext.steps.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <span>
                      {step.body}
                      <Refs ids={step.refs} />
                    </span>
                  </li>
                ))}
              </ol>
              <EnergyBudget budget={learnNext.budget} />
            </div>
          </Section>

          <Section id="glossary" label={glossary.label} title={glossary.title}>
            <div className="space-glossary">
              {glossary.groups.map((group) => (
                <div key={group.letters}>
                  <h3 className="space-subhead">{group.letters}</h3>
                  <dl>
                    {group.terms.map(([term, meaning, anchor]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>
                          {meaning} <a href={`#${anchor}`}>See section</a>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="space-figure-note">
              {glossary.more}
              <Refs ids={glossary.moreRefs} />
            </p>
          </Section>

          <Section id="references" label="sources" title="References.">
            <p className="sec-intro">
              Mission news and future plans were checked against these pages on {spaceMeta.updated}; the background
              sections were last checked on 29 November 2026. Space plans change often, so treat future
              dates as targets, not promises. Photos load from Wikimedia Commons (ESA, ISRO, CNSA, CNES and other
              open-licence images) and, for NASA's own rovers, from NASA's public image library. Each photo is
              credited with its author and licence underneath. Diagrams and rover sketches are Salbotics
              illustrations.
            </p>
            <ol className="space-reference-list">
              {allReferences.map((ref) => (
                <li id={`ref-${ref.id}`} key={ref.id} value={ref.id}>
                  <a href={ref.href} rel="noopener noreferrer">
                    {ref.title}
                  </a>{" "}
                  <span>· {ref.publisher}</span>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </div>
    </div>
  );
}
