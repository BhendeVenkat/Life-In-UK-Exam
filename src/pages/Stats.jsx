import { useStore } from "../store.js";
import { DAYS, MOCK_PASS, QUESTIONS, TOPICS, bankStats, daysComplete, fmtTime, isMastered, localDate, pct, qStat, readiness, sectionsRead, streak } from "../logic.js";
import { Badge, Bar, Checklist, DAY_EMOJI, Stat } from "../components/ui.jsx";

function MockChart({ mocks }) {
  const ms = mocks.slice(-20);
  if (!ms.length) return <p className="muted">Take a mock exam to see your score trend.</p>;
  const W = 640, H = 220, P = 32;
  const x = (i) => P + (ms.length === 1 ? (W - 2 * P) / 2 : (i * (W - 2 * P)) / (ms.length - 1));
  const y = (v) => H - P - (v / 24) * (H - 2 * P);
  const val = (m) => (m.score / m.total) * 24;
  const pts = ms.map((m, i) => `${x(i)},${y(val(m))}`).join(" ");
  const area = `${x(0)},${y(0)} ${pts} ${x(ms.length - 1)},${y(0)}`;
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mock exam scores">
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".45" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      {[0, 6, 12, 18, 24].map((v) => (
        <g key={v}>
          <line x1={P} x2={W - P} y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".08" />
          <text x={P - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="currentColor" opacity=".6">{v}</text>
        </g>
      ))}
      <line x1={P} x2={W - P} y1={y(MOCK_PASS)} y2={y(MOCK_PASS)} stroke="#f59e0b" strokeDasharray="5 4" />
      <text x={W - P} y={y(MOCK_PASS) - 5} textAnchor="end" fontSize="11" fill="#f59e0b">pass 18</text>
      <text x={W - P} y={y(24) - 5} textAnchor="end" fontSize="11" fill="#10b981">target 24</text>
      {ms.length > 1 && <polygon points={area} fill="url(#area)" />}
      <polyline points={pts} fill="none" stroke="url(#line)" strokeWidth="3" />
      {ms.map((m, i) => (
        <circle key={i} cx={x(i)} cy={y(val(m))} r="5" fill={m.score === m.total ? "#10b981" : m.score >= MOCK_PASS ? "#3b82f6" : "#ef4444"} stroke="#fff" strokeWidth="2">
          <title>Mock {mocks.length - ms.length + i + 1}: {m.score}/{m.total}</title>
        </circle>
      ))}
    </svg>
  );
}

function Heatmap({ activity }) {
  const cells = [];
  const d = new Date(); d.setDate(d.getDate() - 27);
  for (let i = 0; i < 28; i++) {
    const k = localDate(d), a = activity[k];
    const n = a ? (a.a || 0) + 3 * (a.r || 0) : 0;
    const l = n === 0 ? "" : n < 10 ? "l1" : n < 25 ? "l2" : n < 50 ? "l3" : "l4";
    cells.push(<span key={k} className={l} title={`${k}: ${a ? `${a.a || 0} answers, ${a.r || 0} sections read` : "no activity"}`} />);
    d.setDate(d.getDate() + 1);
  }
  return <><div className="heat">{cells}</div><div className="small muted">Last 4 weeks</div></>;
}

const fmtDate = (ts) => new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function Stats() {
  const S = useStore();
  const b = bankStats(S), r = readiness(S);
  const passes = S.mocks.filter((m) => m.score >= MOCK_PASS).length;
  const perfect = S.mocks.filter((m) => m.score === m.total).length;
  const weak = QUESTIONS.filter((q) => qStat(S, q.id).wrong > 0)
    .sort((a, c) => qStat(S, c.id).wrong - qStat(S, a.id).wrong || qStat(S, a.id).box - qStat(S, c.id).box).slice(0, 10);

  return (
    <>
      <h1>Progress</h1>
      <div className="card">
        <div className="row spread"><h2>🎯 Exam readiness</h2><b>{r.score}%</b></div>
        <Bar value={r.score} tone={r.ready ? "good" : "rainbow"} />
        <Checklist checks={r.checks} />
      </div>
      <div className="grid g4">
        <Stat tone="blue" num={b.answered} label="Answers given" />
        <Stat tone="green" num={b.answered ? pct(b.correct, b.answered) + "%" : "–"} label="Overall accuracy" />
        <Stat tone="violet" num={`${b.mastered}/${b.total}`} label="Questions mastered" />
        <Stat tone="pink" num={S.mocks.length} label={`Mocks (${passes} pass, ${perfect} perfect)`} />
        <Stat tone="orange" num={`${streak(S)} 🔥`} label="Current streak" />
        <Stat tone="teal" num={Object.keys(S.activity).length} label="Days studied" />
        <Stat tone="amber" num={Object.keys(S.reading).length} label="Sections read" />
        <Stat tone="rose" num={`${daysComplete(S)}/5`} label="Reading days done" />
      </div>
      <div className="card"><h2>📈 Mock exam scores</h2><MockChart mocks={S.mocks} /></div>
      <div className="grid g2">
        <div className="card"><h2>Mastery by chapter</h2>
          <div className="bars">{DAYS.map((d) => { const t = bankStats(S, d.day); return (
            <div className="barrow" key={d.day}><span>{DAY_EMOJI[d.day]} {TOPICS[d.day]}</span><Bar value={pct(t.mastered, t.total)} tone={"d" + d.day} /><span>{pct(t.mastered, t.total)}%</span></div>); })}</div>
        </div>
        <div className="card"><h2>Accuracy by chapter</h2>
          <div className="bars">{DAYS.map((d) => { const t = bankStats(S, d.day); return (
            <div className="barrow" key={d.day}><span>{DAY_EMOJI[d.day]} {TOPICS[d.day]}</span><Bar value={pct(t.correct, t.answered)} tone={"d" + d.day} /><span>{t.answered ? pct(t.correct, t.answered) + "%" : "–"}</span></div>); })}</div>
        </div>
      </div>
      <div className="grid g2">
        <div className="card"><h2>🗓 Study activity</h2><Heatmap activity={S.activity} /></div>
        <div className="card"><h2>📚 Reading course</h2>
          {DAYS.map((d) => { const dc = S.dayCheck[d.day]; return (
            <div className="row spread small line" key={d.day}><span>{DAY_EMOJI[d.day]} Day {d.day}: {d.title}</span>
              <span>{sectionsRead(S, d.day)}/{d.sections.length} · {dc ? (dc.passed ? "✓ " : "") + dc.best + "%" : "–"}</span></div>); })}
        </div>
      </div>
      <div className="card"><h2>📝 Mock exam history</h2>
        {S.mocks.length ? (
          <div className="tablewrap"><table className="mini">
            <thead><tr><th>#</th><th>Date</th><th>Score</th><th>Time</th><th>Result</th><th /></tr></thead>
            <tbody>{S.mocks.map((m, i) => (
              <tr key={i}><td>{i + 1}</td><td>{fmtDate(m.date)}</td><td>{m.score}/{m.total}</td><td>{fmtTime(m.seconds)}</td>
                <td>{m.score === m.total ? <Badge tone="good">Perfect</Badge> : m.score >= MOCK_PASS ? <Badge tone="good">Pass</Badge> : <Badge tone="bad">Fail</Badge>}</td>
                <td><a href={`#/mock/${i}`}>Review</a></td></tr>)).reverse()}</tbody>
          </table></div>
        ) : <p className="muted">No mock exams yet.</p>}
      </div>
      <div className="card"><h2>🎯 Most-missed questions</h2>
        {weak.length ? weak.map((q) => (
          <div className="review ko" key={q.id}><strong>{q.q}</strong>
            <div>Answer: <strong>{q.answer.map((x) => q.options[x]).join(" + ")}</strong></div>
            <div className="small muted">Wrong {qStat(S, q.id).wrong}× · {isMastered(S, q.id) ? "now mastered ✅" : "not yet mastered"}</div></div>
        )) : <p className="muted">Nothing missed yet – great!</p>}
      </div>
    </>
  );
}
