import { Link } from "react-router";
import { readableNotes } from "../notes";
import { evidenceLabels, intro, leadCards, lessons, status, studies, working } from "./content";
import { AnnotatedPicture, BearingFigure, EndpointFigure } from "./Figures";
import { RND_LOG_PUBLISHED } from "./meta";

const figures = { bearing: BearingFigure, endpoint: EndpointFigure };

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
