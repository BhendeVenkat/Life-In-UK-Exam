import { useStore } from "../store.js";
import { DAYCHECK_PASS, KIND_LABEL, MOCK_PASS, QMAP, fmtTime, isCorrect, pct } from "../logic.js";
import { Badge, Confetti, ReviewList, StartButton, TopicBreakdown } from "../components/ui.jsx";

const fmtDate = (ts) => new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function Results() {
  const S = useStore();
  const r = S.last;
  if (!r) return <div className="card"><h2>No results yet</h2><a className="btn primary" href="#/practice">Practise</a></div>;
  const p = pct(r.score, r.total);
  let verdict, actions, celebrate = false;

  if (r.kind === "mock") {
    const pass = r.score >= MOCK_PASS;
    celebrate = r.score === r.total;
    verdict = celebrate ? <Badge tone="good">🏆 PERFECT – 24/24</Badge>
      : pass ? <><Badge tone="good">PASS</Badge> <span className="small">Real pass mark is {MOCK_PASS}/24 – keep going until 24/24 is routine.</span></>
        : <><Badge tone="bad">FAIL</Badge> <span className="small">You need {MOCK_PASS}/24 to pass.</span></>;
    actions = <><StartButton kind="mock" className="btn light">New mock exam</StartButton><StartButton kind="review" className="btn ghost">Review mistakes</StartButton></>;
  } else if (r.kind === "daycheck") {
    const d = r.param.day;
    celebrate = r.passed;
    verdict = r.passed ? <><Badge tone="good">PASSED</Badge> Day {d} complete!</>
      : <><Badge tone="bad">NOT PASSED</Badge> You need {Math.round(DAYCHECK_PASS * 100)}%. Re-read the key facts and memory tips, then try again.</>;
    actions = r.passed
      ? (d < 5 ? <a className="btn light" href={`#/day/${d + 1}`}>Start Day {d + 1} →</a> : <a className="btn light" href="#/practice">Start the practice phase →</a>)
      : <><StartButton kind="daycheck" day={d} className="btn light">Retry Day {d} check</StartButton><a className="btn ghost" href={`#/day/${d}`}>Back to reading</a></>;
  } else {
    celebrate = r.score === r.total;
    actions = <><a className="btn light" href="#/practice">Back to practice</a><StartButton kind={r.kind} day={r.param?.day} n={r.param?.n} className="btn ghost">Go again</StartButton></>;
  }

  return (
    <>
      {celebrate && <Confetti />}
      <section className={"hero result " + (p >= 75 ? "win" : "lose")}>
        <div className="hero-text center">
          <div className="small">{KIND_LABEL[r.kind]} · {fmtDate(r.date)} · {fmtTime(r.seconds)}</div>
          <div className="result-big">{r.score}/{r.total}</div>
          <div>{p}% &nbsp; {verdict}</div>
          <div className="row center" style={{ marginTop: "1rem" }}>{actions}</div>
        </div>
      </section>
      <div className="card"><h2>By chapter</h2><TopicBreakdown byDay={r.byDay} /></div>
      <div className="card"><h2>Answer review</h2><ReviewList results={r.results} /></div>
    </>
  );
}

export function MockReview({ i }) {
  const S = useStore();
  const m = S.mocks[i];
  if (!m) return <div className="card"><h2>Mock not found</h2></div>;
  const results = m.ids.map((id) => ({ id, sel: (m.answers || {})[id] || [], ok: QMAP[id] ? isCorrect(QMAP[id], (m.answers || {})[id]) : false }));
  return (
    <>
      <div className="card">
        <a href="#/stats" className="small">← Back to progress</a>
        <h1>Mock exam #{i + 1}</h1>
        <p>{fmtDate(m.date)} · <b>{m.score}/{m.total}</b> · {fmtTime(m.seconds)}</p>
        <TopicBreakdown byDay={m.byDay} />
      </div>
      <div className="card"><h2>Answer review</h2><ReviewList results={results} /></div>
    </>
  );
}
