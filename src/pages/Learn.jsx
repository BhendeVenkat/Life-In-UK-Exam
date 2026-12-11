import { DAYS } from "../logic.js";
import { DAY_EMOJI } from "../components/ui.jsx";
import { EXAM_TIPS, STUDY_PLAN, TECHNIQUES, TIMELINE } from "../data/techniques.js";
import { MemoryTips } from "./Day.jsx";

const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Learn() {
  return (
    <>
      <section className="hero learnhero">
        <div className="hero-text">
          <h1>🧠 How to learn &amp; memorise</h1>
          <p>Reading alone is not enough. These proven techniques turn 500 facts into long-term memory – use them with every day of the course.</p>
          <div className="row">
            <button className="btn light" onClick={() => jump("techniques")}>Techniques</button>
            <button className="btn ghost" onClick={() => jump("mnemonics")}>Mnemonics</button>
            <button className="btn ghost" onClick={() => jump("timeline")}>Timeline</button>
            <a className="btn ghost" href="#/revise">Revision sheet</a>
          </div>
        </div>
        <div className="bigemoji">💡</div>
      </section>

      <h2 className="section-title" id="techniques">9 techniques that work</h2>
      <div className="grid g3">
        {TECHNIQUES.map((t) => (
          <div key={t.title} className={"card technique tc-" + t.color}>
            <div className="ticon">{t.icon}</div>
            <h3>{t.title}</h3>
            <p>{t.what}</p>
            <p className="small"><b>In this course:</b> {t.how}</p>
          </div>
        ))}
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>🗓 Recommended study plan</h2>
          <ol className="plan">
            {STUDY_PLAN.map((p) => <li key={p.when}><b>{p.when}:</b> {p.what}</li>)}
          </ol>
        </div>
        <div className="card">
          <h2>✍️ Exam-day technique</h2>
          <ul className="ticks">{EXAM_TIPS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>

      <h2 className="section-title" id="mnemonics">Mnemonics for every day</h2>
      {DAYS.map((d) => (
        <div className={"card t" + d.day} key={d.day}>
          <h3 className="dayhead">{DAY_EMOJI[d.day]} Day {d.day}: {d.title}</h3>
          <MemoryTips day={d.day} />
        </div>
      ))}

      <h2 className="section-title" id="timeline">⏳ History timeline</h2>
      <div className="card">
        <p className="muted small">Learn the dates as a story in order. Cover the right side and test yourself on each date.</p>
        <ol className="timeline">
          {TIMELINE.map(([when, what], i) => (
            <li key={when} style={{ "--hue": (i * 360) / TIMELINE.length }}>
              <span className="when">{when}</span><span className="what">{what}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
