import { useStore } from "../store.js";
import { DAYS, MASTER_BOX, MOCK_N, MOCK_PASS, MOCK_SECONDS, QUESTIONS, TOPICS, bankStats, daysComplete, practiceUnlocked, qStat, readiness, pct } from "../logic.js";
import { Bar, Checklist, DAY_EMOJI, StartButton } from "../components/ui.jsx";
import { nextAction } from "./Home.jsx";

export default function Practice() {
  const S = useStore();
  if (!practiceUnlocked(S)) {
    const na = nextAction(S);
    return (
      <div className="card">
        <h1>🔒 Practice phase</h1>
        <p>The question bank and mock exams unlock after you complete all 5 reading days ({daysComplete(S)}/5 done).</p>
        <p className="small muted">Already studied the handbook? You can unlock everything in <a href="#/settings">Settings</a>.</p>
        <a className="btn primary" href={na.href}>{na.label}</a>
      </div>
    );
  }
  const b = bankStats(S), r = readiness(S);
  const due = QUESTIONS.filter((q) => { const s = qStat(S, q.id); return s.seen && s.box < MASTER_BOX; }).length;
  const unseen = b.total - b.seen;

  return (
    <>
      <h1>Practice</h1>
      <section className="hero mockhero">
        <div className="hero-text">
          <h2>📝 Mock exam</h2>
          <p>{MOCK_N} questions · {MOCK_SECONDS / 60} minutes · no feedback until you submit – just like the real test.
            Pass mark is {MOCK_PASS}/24, but <b>your target is 24/24</b>.</p>
          <StartButton kind="mock" className="btn light">Start mock exam</StartButton>
        </div>
        <div className="bigemoji">⏱️</div>
      </section>

      <div className="grid g3">
        <div className="card mode tone-rose">
          <h3>🔁 Review mistakes</h3>
          <p className="small">{due} question{due === 1 ? "" : "s"} you got wrong or haven't mastered yet. Most-missed first.</p>
          <StartButton kind="review" className="btn primary" disabled={!due}>Review {Math.min(20, due)}</StartButton>
        </div>
        <div className="card mode tone-blue">
          <h3>🆕 New questions</h3>
          <p className="small">{unseen} question{unseen === 1 ? "" : "s"} you have never answered.</p>
          <StartButton kind="new" className="btn primary" disabled={!unseen}>Practise {Math.min(20, unseen)}</StartButton>
        </div>
        <div className="card mode tone-amber">
          <h3>⚡ Quick 10</h3>
          <p className="small">Ten mixed questions, weighted towards your weak spots.</p>
          <StartButton kind="quick" className="btn primary">Start</StartButton>
        </div>
        <div className="card mode tone-violet">
          <h3>🃏 Flashcards</h3>
          <p className="small">Flip cards to drill answers fast – great for the bus or a coffee break.</p>
          <a className="btn primary" href="#/flashcards">Open flashcards</a>
        </div>
        <div className="card mode tone-green">
          <h3>🧠 Memory tips</h3>
          <p className="small">Mnemonics, a history timeline and proven study techniques.</p>
          <a className="btn primary" href="#/learn">Learn techniques</a>
        </div>
        <div className="card mode tone-teal">
          <h3>📄 Revision sheet</h3>
          <p className="small">Every key fact on one page – read the night before.</p>
          <a className="btn primary" href="#/revise">Open sheet</a>
        </div>
      </div>

      <h2 className="section-title">By chapter</h2>
      <div className="grid g2">
        {DAYS.map((d) => {
          const t = bankStats(S, d.day);
          return (
            <div className={`card chapter t${d.day}`} key={d.day}>
              <div className="row spread"><h3>{DAY_EMOJI[d.day]} {TOPICS[d.day]}</h3><span className="small muted">{t.total} Qs</span></div>
              <Bar value={pct(t.mastered, t.total)} tone={"d" + d.day} />
              <p className="small muted">{t.mastered}/{t.total} mastered · accuracy {t.answered ? pct(t.correct, t.answered) + "%" : "–"}</p>
              <div className="row">
                <StartButton kind="topic" day={d.day} n={10} className="btn small">10 Qs</StartButton>
                <StartButton kind="topic" day={d.day} n={20} className="btn small">20 Qs</StartButton>
                <StartButton kind="topic" day={d.day} n="all" className="btn small">All {t.total}</StartButton>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="row spread"><h2>🎯 Readiness</h2><b>{r.score}%</b></div>
        <Bar value={r.score} tone={r.ready ? "good" : "rainbow"} />
        <Checklist checks={r.checks} />
      </div>
    </>
  );
}
