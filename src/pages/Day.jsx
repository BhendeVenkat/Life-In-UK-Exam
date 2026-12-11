import { useStore, update } from "../store.js";
import { DAYCHECK_N, DAYCHECK_PASS, dayComplete, dayObj, dayUnlocked, logActivity, pct, readingDone, sectionsRead } from "../logic.js";
import { Badge, Bar, DAY_EMOJI, StartButton } from "../components/ui.jsx";
import { DAY_TIPS } from "../data/techniques.js";

export function MemoryTips({ day }) {
  return (
    <div className="tips">
      {DAY_TIPS[day].map((t) => (
        <div className="mtip" key={t.k}>
          <div className="mk">{t.k}</div>
          <div className="mm">{t.m}</div>
          <div className="md small">{t.d}</div>
        </div>
      ))}
    </div>
  );
}

export default function Day({ d }) {
  const S = useStore();
  const day = dayObj(d);
  if (!day) return <div className="card"><h2>Page not found</h2></div>;
  if (!dayUnlocked(S, d)) {
    return (
      <div className="card">
        <h2>🔒 Day {d} is locked</h2>
        <p>Finish the reading and pass the day check for Day {d - 1} first.</p>
        <a className="btn primary" href={`#/day/${d - 1}`}>Go to Day {d - 1}</a>
      </div>
    );
  }
  const n = day.sections.length, rd = sectionsRead(S, d), dc = S.dayCheck[d];
  const toggle = (id) => update((st) => {
    if (st.reading[id]) delete st.reading[id];
    else { st.reading[id] = Date.now(); logActivity(st, "r"); }
  });
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className={"t" + d}>
      <section className="dayhero">
        <div className="row spread">
          <span className="pill">{DAY_EMOJI[d]} Day {d} of 5</span>
          <span className="pill">⏱ ~{day.minutes} min</span>
        </div>
        <h1>{day.title}</h1>
        <p>{day.subtitle}</p>
        <Bar value={pct(rd, n)} tone="light" />
        <p className="small">{rd}/{n} sections read</p>
      </section>

      <div className="card toc">
        <h3>In this lesson</h3>
        {day.sections.map((s, i) => (
          <button key={s.id} className="toclink" onClick={() => jump(s.id)}>
            <span className={S.reading[s.id] ? "tick on" : "tick"}>{S.reading[s.id] ? "✓" : i + 1}</span> {s.title}
          </button>
        ))}
        <button className="toclink" onClick={() => jump("memory")}><span className="tick">🧠</span> Memory tips for today</button>
      </div>

      <div className="card study-tip">
        <b>📖 How to study this day:</b> read one section, then <b>cover the key-facts box</b> and try to recall it out loud
        before marking the section as read. Finish with the memory tips and the day check.
      </div>

      {day.sections.map((s, i) => (
        <article className="card lesson" id={s.id} key={s.id}>
          <div className="row spread">
            <h2><span className="num">{i + 1}</span> {s.title}</h2>
            {S.reading[s.id] && <Badge tone="good">✓ Read</Badge>}
          </div>
          <div className="lesson-body" dangerouslySetInnerHTML={{ __html: s.body }} />
          <details className="facts" open>
            <summary>⭐ Key facts to memorise <span className="small muted">(tap to hide &amp; test yourself)</span></summary>
            <ul>{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </details>
          <button className={"btn " + (S.reading[s.id] ? "" : "primary")} onClick={() => toggle(s.id)}>
            {S.reading[s.id] ? "Mark as unread" : "✓ Mark section as read"}
          </button>
        </article>
      ))}

      <div className="card" id="memory">
        <h2>🧠 Memory tips for Day {d}</h2>
        <p className="muted">Mnemonics and tricks for the hardest facts of today. Say them out loud – it helps.</p>
        <MemoryTips day={d} />
      </div>

      <div className="card checkcard">
        <h2>✅ End-of-day check</h2>
        <p>{DAYCHECK_N} questions from today's material. Score at least {Math.round(DAYCHECK_PASS * 100)}% to complete Day {d}
          {d < 5 ? ` and unlock Day ${d + 1}` : " and unlock the practice phase"}.</p>
        {dc && <p className="small">Attempts: {dc.attempts} · Best: {dc.best}% · {dc.passed ? <Badge tone="good">Passed</Badge> : <Badge tone="bad">Not passed yet</Badge>}</p>}
        <div className="row">
          {readingDone(S, d) || S.settings.unlockAll
            ? <StartButton kind="daycheck" day={d} className="btn primary">Start Day {d} check</StartButton>
            : <p className="muted small">Mark all {n} sections as read to unlock the check.</p>}
          {dayComplete(S, d) && (d < 5 ? <a className="btn" href={`#/day/${d + 1}`}>Go to Day {d + 1} →</a> : <a className="btn" href="#/practice">Go to practice →</a>)}
        </div>
      </div>
    </div>
  );
}
