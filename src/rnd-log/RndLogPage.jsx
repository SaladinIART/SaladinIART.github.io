import { Link } from "react-router";
import { readableNotes } from "../notes";
import { evidenceLabels, intro, leadCards, lessons, status, studies, working } from "./content";
import { assembly, assemblyIntro } from "./assembly";
import { decisions, decisionsIntro, repoLink } from "./decisions";
import { AnnotatedPicture, BatteryFigure, BearingFigure, EdgeFigure, EndpointFigure, MapFigure } from "./Figures";
import { RND_LOG_PUBLISHED } from "./meta";
import { video } from "./video";

const figures = { battery: BatteryFigure, bearing: BearingFigure, edge: EdgeFigure, endpoint: EndpointFigure, map: MapFigure };

function Evidence({ kind }) {
  return (
    <span className={`evidence-chip evidence-${kind === "fea" ? "calculated" : kind}`}>{evidenceLabels[kind]}</span>
  );
}

function LeadCard({ card }) {
  const Figure = figures[card.figure];
  return (
    <article className="rnd-lead" id={card.id}>
      <div className="rnd-lead-copy">
        <p className="rnd-meta">
          <span>
            {card.project} · {card.date}
          </span>
          <Evidence kind={card.evidence} />
        </p>
        <h3>{card.title}</h3>
        <dl className="rnd-blocks">
          {card.blocks.map((block) => (
            <div key={block.k}>
              <dt>{block.k}</dt>
              <dd>{block.v}</dd>
            </div>
          ))}
        </dl>
        <p className="rnd-lesson">
          <strong>What I learned:</strong> {card.lesson}
        </p>
        <dl className="rnd-foot">
          <div>
            <dt>Who did what</dt>
            <dd>{card.roles}</dd>
          </div>
          <div>
            <dt>Limit</dt>
            <dd>{card.limit}</dd>
          </div>
          <div>
            <dt>Next physical check</dt>
            <dd>{card.next}</dd>
          </div>
        </dl>
      </div>
      <Figure />
    </article>
  );
}

function Entry({ entry }) {
  return (
    <li className="rnd-entry">
      <p className="rnd-meta">
        <Evidence kind={entry.evidence} />
      </p>
      <h4>{entry.title}</h4>
      <dl>
        <div>
          <dt>Problem</dt>
          <dd>{entry.problem}</dd>
        </div>
        <div>
          <dt>Change</dt>
          <dd>{entry.change}</dd>
        </div>
        <div>
          <dt>Still open</dt>
          <dd>{entry.open}</dd>
        </div>
      </dl>
    </li>
  );
}

function Proof({ links }) {
  return (
    <p className="rnd-proof">
      <strong>See the evidence:</strong>{" "}
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 && " · "}
          <a href={link.href}>{link.label}</a>
        </span>
      ))}
    </p>
  );
}

function Decision({ item, number }) {
  const Figure = item.figure && figures[item.figure];
  const parts = [
    ["Why I chose it", item.why],
    ["What happened", item.result],
    ["What it cost", item.cost],
    ["What would reopen it", item.reopen],
  ];
  return (
    <li className="rnd-decision" id={`decision-${item.id}`}>
      <p className="rnd-meta">
        <span>
          Decision {number} · {item.date}
        </span>
        <Evidence kind={item.evidence} />
      </p>
      <h4>{item.title}</h4>
      <dl className="rnd-blocks">
        <div>
          <dt>The conflict</dt>
          <dd>{item.conflict}</dd>
        </div>
        <div>
          <dt>What I chose</dt>
          <dd>{item.choice}</dd>
        </div>
      </dl>
      {Figure && <Figure />}
      <details className="rnd-reasoning">
        <summary>
          The options, the reasons and the result<span className="visually-hidden">: {item.title}</span>
        </summary>
        <h5>Options I weighed</h5>
        <ul className="rnd-options">
          {item.options.map((option) => (
            <li key={option.name} className={option.chosen ? "is-chosen" : undefined}>
              <strong>{option.name}</strong>
              <span>{option.verdict}</span>
            </li>
          ))}
        </ul>
        <dl className="rnd-blocks">
          {parts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </details>
      <p className="rnd-lesson">
        <strong>Worth remembering:</strong> {item.lesson}
      </p>
      <Proof links={item.proof} />
    </li>
  );
}

function Decisions() {
  return (
    <>
      <h3 className="rnd-sub" id="explorer-6-decisions">
        Decisions that pulled both ways
      </h3>
      <p className="rnd-decisions-intro">
        {decisionsIntro} The full record is public: <a href={repoLink.href}>{repoLink.label}</a>.
      </p>
      <ol className="rnd-decisions">
        {decisions.map((item, index) => (
          <Decision item={item} number={index + 1} key={item.id} />
        ))}
      </ol>
    </>
  );
}

function AssemblyChange({ item }) {
  const blocks = [
    ["What didn't work", item.failed],
    ["Why", item.why],
    ["What I tried first", item.tried],
    ["What I changed", item.changed],
    ["To be open about it", item.honest],
  ].filter(([, text]) => text);
  return (
    <article className="rnd-decision" id={`assembly-${item.id}`}>
      <p className="rnd-meta">
        <Evidence kind={item.evidence} />
      </p>
      <h4>{item.title}</h4>
      {item.views && (
        <figure className="evidence-figure rnd-figure rnd-assembly">
          <div className={`rnd-views rnd-views-${item.layout}`}>
            {item.views.map((view) => (
              <div className="rnd-view" key={view.label}>
                <p>{view.label}</p>
                <div className="rnd-picture">
                  <img src={view.src} alt={view.alt} width={view.width} height={view.height} loading="lazy" decoding="async" />
                  {view.dots.map(([number, x, y]) => (
                    <span className="rnd-dot" aria-hidden="true" key={number} style={{ left: `${x}%`, top: `${y}%` }}>
                      {number}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <figcaption>
            <ol className="rnd-legend">
              {item.legend.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ol>
            <p>{item.note ?? (item.layout === "wide" ? "CAD pictures, left side of the robot. Plates that seem to overlap are bolted flat against each other; the screws aren't drawn." : "Cut through the CAD, seen from the front.")} Not photos.</p>
          </figcaption>
        </figure>
      )}
      <dl className="rnd-blocks">
        {blocks.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {item.table && (
        <table className="rnd-fixes">
          <thead>
            <tr>
              <th scope="col">Found</th>
              <th scope="col">Changed</th>
            </tr>
          </thead>
          <tbody>
            {item.table.map(([found, changed]) => (
              <tr key={found}>
                <td>{found}</td>
                <td>{changed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="rnd-lesson">
        <strong>Worth remembering:</strong> {item.lesson}
      </p>
      <Proof links={item.proof} />
    </article>
  );
}

function Assembly() {
  return (
    <>
      <h3 className="rnd-sub" id="explorer-6-assembly">
        How the assembly changed
      </h3>
      <p className="rnd-decisions-intro">{assemblyIntro}</p>
      <div className="rnd-decisions">
        {assembly.map((item) => (
          <AssemblyChange item={item} key={item.id} />
        ))}
      </div>
    </>
  );
}

function SimulatorVideo() {
  return (
    <>
      <h3 className="rnd-sub" id="explorer-6-video">
        {video.title}
      </h3>
      <p className="rnd-decisions-intro">{video.intro}</p>
      <figure className="evidence-figure rnd-video">
        <video
          controls
          playsInline
          preload="none"
          poster={video.poster}
          width={video.width}
          height={video.height}
          aria-label="Simulated Explorer 6 driving, stopping before a low block, climbing a ramp and drawing a map. No sound."
        >
          <source src={video.file} type="video/mp4" />
          <a href={video.file}>Open the video</a>
        </video>
        <figcaption>
          <p className="rnd-meta">
            <Evidence kind="simulated" />
            <span>31 Dec 2026. Not a film of a real robot.</span>
          </p>
          <ol className="rnd-scenes">
            {video.scenes.map((scene) => (
              <li key={scene.at}>
                <span>{scene.at}</span>
                <span>{scene.text}</span>
              </li>
            ))}
          </ol>
          <p className="rnd-missing">
            <strong>What the video doesn't show:</strong> {video.missing} <a href={video.missingLink.href}>{video.missingLink.label}</a>.
          </p>
        </figcaption>
      </figure>
      <Proof links={video.proof} />
    </>
  );
}

function Study({ study }) {
  return (
    <section id={study.id} aria-labelledby={`${study.id}-title`}>
      <div className="wrap">
        <p className="sec-label">design study</p>
        <h2 id={`${study.id}-title`}>{study.name}</h2>
        <p className="sec-intro">{study.question}</p>
        <div className="rnd-study">
          <AnnotatedPicture image={study.image} points={study.points} />
          <dl className="rnd-blocks">
            <div>
              <dt>Main decision</dt>
              <dd>{study.decision}</dd>
            </div>
            <div>
              <dt>Next physical check</dt>
              <dd>{study.next}</dd>
            </div>
            <div>
              <dt>Parts</dt>
              <dd>{study.parts}</dd>
            </div>
          </dl>
        </div>
        {study.id === "explorer-6" && <SimulatorVideo />}
        {study.id === "explorer-6" && <Decisions />}
        {study.id === "explorer-6" && <Assembly />}
        {study.history && (
          <>
            <h3 className="rnd-sub">How it got here</h3>
            <ol className="rnd-history">
              {study.history.map((step) => (
                <li key={step.date}>
                  <strong>{step.date}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </>
        )}
        <h3 className="rnd-sub">Problems found, and what changed</h3>
        <ul className="rnd-entries">
          {study.entries.map((entry) => (
            <Entry entry={entry} key={entry.title} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function RndLogPage() {
  return (
    <div id="top" className="rnd">
      <div className="wrap hero">
        {!RND_LOG_PUBLISHED && (
          <aside className="draft-banner" role="note">
            <strong>Draft, not published.</strong> Visible only in local preview until the owner approves the exact
            text and pictures.
          </aside>
        )}
        <p className="kicker">{intro.kicker}</p>
        <h1>{intro.title}</h1>
        <p className="sub">{intro.sub}</p>
        <aside className="case-notice" aria-label="What these results are">
          <strong>Before you read</strong>
          <p>{intro.boundary}</p>
        </aside>
        <ul className="rnd-status" aria-label="Project status">
          {status.map((item) => (
            <li key={item.project}>
              <p className="rnd-status-head">
                <a href={`#${item.anchor}`}>{item.project}</a>
                <span>{item.date}</span>
              </p>
              <p>{item.line}</p>
              <p className="rnd-status-next">
                <strong>Next physical check:</strong> {item.next}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="rnd-lead-title">
        <div className="wrap">
          <p className="sec-label">two decisions</p>
          <h2 id="rnd-lead-title">Two problems that changed how I check things.</h2>
          {leadCards.map((card) => (
            <LeadCard card={card} key={card.id} />
          ))}
        </div>
      </section>

      {studies.map((study) => (
        <Study study={study} key={study.id} />
      ))}

      <section aria-labelledby="rnd-lessons-title">
        <div className="wrap">
          <p className="sec-label">lessons used again</p>
          <h2 id="rnd-lessons-title">Where one problem changed a later decision.</h2>
          <ol className="rnd-lessons">
            {lessons.map((lesson) => (
              <li key={lesson.first}>
                <p>{lesson.first}</p>
                <p>
                  <span aria-hidden="true">→ </span>
                  {lesson.later}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="rnd-working-title">
        <div className="wrap">
          <p className="sec-label">how this is done</p>
          <h2 id="rnd-working-title">Who does what, and the limits.</h2>
          <div className="rnd-two">
            <div>
              <h3>Roles</h3>
              <ul className="list">
                {working.roles.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="rnd-harness">
                <strong>Harness engineering.</strong> {working.harness}{" "}
                <Link to={working.harnessLink.to}>{working.harnessLink.label}</Link>.
              </p>
            </div>
            <div>
              <h3>Limits</h3>
              <ul className="list">
                {working.limits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          {readableNotes.length > 0 && (
            <>
              <h3 className="rnd-sub">Longer notes</h3>
              <ul className="list">
                {readableNotes.map((note) => (
                  <li key={note.slug}>
                    <Link to={`/notes/${note.slug}`}>
                      {note.number}: {note.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
