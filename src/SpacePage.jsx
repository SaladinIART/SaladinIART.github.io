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

// Loads one photo from NASA's Image and Video Library at view time and credits it. If the API is
// unreachable the figure is simply left out, so the page never shows a broken image.
function NasaPhoto({ photo, caption }) {
  const [item, setItem] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const url =
      "https://images-api.nasa.gov/search?media_type=image&page_size=5" +
      `&year_start=${photo.yearStart}&q=${encodeURIComponent(photo.query)}`;
    fetch(url)
      .then((response) => (response.ok ? response.json() : null))
      .then((json) => {
        const hit = json?.collection?.items?.find((entry) => entry.links?.[0]?.href && entry.data?.[0]);
        if (!hit || cancelled) return;
        const data = hit.data[0];
        setItem({
          src: hit.links[0].href.replace("~thumb", "~medium"),
          thumb: hit.links[0].href,
          title: data.title,
          center: data.center,
          page: `https://images.nasa.gov/details/${encodeURIComponent(data.nasa_id)}`,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [photo.query, photo.yearStart]);

  if (!item) return null;
  return (
    <figure className="space-photo">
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
        {caption && <span>{caption} </span>}
        <span className="space-credit">
          Image: NASA{item.center ? ` / ${item.center}` : ""}, “{item.title}”, via{" "}
          <a href={item.page} rel="noopener noreferrer">
            NASA Image and Video Library
          </a>
          .
        </span>
      </figcaption>
    </figure>
  );
}

function StatTiles() {
  return (
    <ul className="space-stats">
      {spaceStats.map((stat) => (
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
        Bars run from landing to last contact, or to today for rovers still working. Sources: Wikipedia “Mars rover”,
        ESA, DLR.
        <Refs ids={[5, 16, 18]} />
      </p>
    </figure>
  );
}

function RoverCards() {
  return (
    <ul className="space-card-grid">
      {rovers.map((rover) => (
        <li className="space-card" key={rover.name}>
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
        </li>
      ))}
    </ul>
  );
}

function HorizontalBars({ title, rows, valueOf, labelOf, note, refs }) {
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
                className="space-hbar"
                style={{ width: `${Math.max((valueOf(row) / max) * 100, 0.8).toFixed(2)}%` }}
                title={`${row.name}: ${labelOf(row)}`}
              />
            </span>
            <span className="space-hbar-value">{labelOf(row)}</span>
          </li>
        ))}
      </ul>
      <p className="space-figure-note">
        {note}
        <Refs ids={refs} />
      </p>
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

export default function SpacePage() {
  return (
    <div id="top" className="space-page">
      <div className="wrap hero">
        <p className="kicker">{spaceHero.kicker}</p>
        <h1>{spaceHero.title}</h1>
        <p className="sub">{spaceHero.sub}</p>
        <p className="space-updated">Last checked {spaceMeta.updated}.</p>
        <StatTiles />
      </div>

      <section aria-labelledby="space-rovers-title">
        <div className="wrap">
          <p className="sec-label">mars rovers</p>
          <h2 id="space-rovers-title">From a small 1997 pioneer to car-sized labs.</h2>
          <p className="sec-intro">
            A rover is a mobile robot geologist. It drives to rocks scientists pick from orbit and Earth-based images,
            then photographs, zaps, drills or scoops them. Because commands take minutes to arrive, modern rovers
            plan short drives for themselves and stop if something looks wrong.
            <Refs ids={[5, 20]} />
          </p>
          <RoverTimeline />
          <RoverCards />
          <div className="space-two-col">
            <HorizontalBars
              title={roverDistance.title}
              rows={roverDistance.rows}
              valueOf={(row) => row.value}
              labelOf={(row) => `${row.value} km`}
              note={roverDistance.note}
              refs={[5, 6]}
            />
            <HorizontalBars
              title={signalDelay.title}
              rows={signalDelay.rows}
              valueOf={(row) => row.seconds}
              labelOf={(row) => row.label}
              note={signalDelay.note}
              refs={[20, 21]}
            />
          </div>
          <NasaPhoto photo={spacePhotos.mars} caption="Perseverance on Mars." />
        </div>
      </section>

      <section aria-labelledby="space-mars-now-title">
        <div className="wrap">
          <p className="sec-label">{marsNow.label}</p>
          <h2 id="space-mars-now-title">{marsNow.title}</h2>
          <div className="sec-intro">
            {marsNow.paragraphs.map((paragraph) => (
              <p key={paragraph.text}>
                {paragraph.text}
                <Refs ids={paragraph.refs} />
              </p>
            ))}
          </div>
          <NasaPhoto photo={spacePhotos.curiosity} caption="Curiosity on Mount Sharp, Gale crater." />
        </div>
      </section>

      <section aria-labelledby="space-advances-title">
        <div className="wrap">
          <p className="sec-label">{advances.label}</p>
          <h2 id="space-advances-title">{advances.title}</h2>
          <NasaPhoto photo={spacePhotos.artemis} caption="Artemis II lifts off, 1 April 2026." />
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
          <NasaPhoto photo={spacePhotos.moon} caption="The view from Orion during Artemis II." />
        </div>
      </section>

      <section aria-labelledby="space-agencies-title">
        <div className="wrap">
          <p className="sec-label">space agencies</p>
          <h2 id="space-agencies-title">Where each major agency is now.</h2>
          <p className="sec-intro">
            Five government agencies run most deep-space exploration, with private companies such as SpaceX building
            more of the rockets and landers they use.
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
        </div>
      </section>

      <section aria-labelledby="space-refs-title">
        <div className="wrap">
          <p className="sec-label">sources</p>
          <h2 id="space-refs-title">References.</h2>
          <p className="sec-intro">
            Facts were checked against these pages on {spaceMeta.updated}. Space plans change often, so treat future
            dates as targets, not promises. Photos are loaded from NASA's public image library and credited under each
            one.
          </p>
          <ol className="space-reference-list">
            {spaceReferences.map((ref) => (
              <li id={`ref-${ref.id}`} key={ref.id}>
                <a href={ref.href} rel="noopener noreferrer">
                  {ref.title}
                </a>{" "}
                <span>· {ref.publisher}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
