import { useState } from "react";
import { useStore, update } from "../store.js";
import {
  DAYS, QUESTIONS, KIND_LABEL, bankStats, dayComplete, dayUnlocked, daysComplete, localDate,
  practiceUnlocked, readiness, sectionsRead, streak, pct,
} from "../logic.js";
import { Bar, Badge, Checklist, DAY_EMOJI, Ring, Stat } from "../components/ui.jsx";
import { TECHNIQUES } from "../data/techniques.js";

export function nextAction(S) {
  if (S.active) return { href: "#/quiz", label: "Resume " + KIND_LABEL[S.active.kind] };
  for (const d of DAYS) {
    if (!dayComplete(S, d.day)) return { href: "#/day/" + d.day, label: (sectionsRead(S, d.day) ? "Continue" : "Start") + " Day " + d.day };
  }
  const b = bankStats(S);
  return b.seen < b.total ? { href: "#/practice", label: "Practise new questions" } : { href: "#/practice", label: "Take a mock exam" };
}

function Onboarding() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  return (
    <form className="card onboarding" onSubmit={(e) => { e.preventDefault(); update((S) => { S.profile.name = name.trim(); S.profile.examDate = date; }); }}>
      <h2>👋 Welcome! Let's set you up</h2>
      <p className="muted">Optional – used for your dashboard greeting and exam countdown.</p>
      <div className="row">
        <input placeholder="Your first name" value={name} onChange={(e) => setName(e.target.value)} required />
        <label className="muted small">Exam date <input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button className="btn primary">Save</button>
      </div>
    </form>
  );
}

export default function Home() {
  const S = useStore();
  const r = readiness(S), b = bankStats(S), na = nextAction(S);
  const best = S.mocks.length ? Math.max(...S.mocks.map((m) => m.score)) : null;
  let countdown = null;
  if (S.profile.examDate) {
    const days = Math.ceil((new Date(S.profile.examDate + "T00:00:00") - new Date(localDate() + "T00:00:00")) / 86400000);
    countdown = days >= 0 ? <div className="pill">📆 Exam in <b>{days}</b> day{days === 1 ? "" : "s"}</div> : <div className="pill">Exam date passed</div>;
  }
  const tip = TECHNIQUES[new Date().getDate() % TECHNIQUES.length];
  const pu = practiceUnlocked(S);

  return (
    <>
      {!S.profile.name && <Onboarding />}
      {S.active && <a className="flash" href="#/quiz">⏸ You have an unfinished <b>{KIND_LABEL[S.active.kind]}</b> – tap to resume</a>}

      <section className="hero">
        <div className="hero-text">
          <h1>{S.profile.name ? `Welcome back, ${S.profile.name}!` : "Life in the UK – 5-Day Course"}</h1>
          <p>5 days of reading, then unlimited practice and mock exams until you score <b>24/24</b> every time.</p>
          <div className="row">
            <a className="btn light" href={na.href}>▶ {na.label}</a>
            <a className="btn ghost" href="#/learn">🧠 How to memorise</a>
          </div>
          {countdown}
        </div>
        <Ring value={r.score} label="ready" />
      </section>

      <div className="grid g4">
        <Stat tone="blue" num={`${daysComplete(S)}/5`} label="Reading days done" />
        <Stat tone="green" num={`${pct(b.mastered, b.total)}%`} label="Questions mastered" />
        <Stat tone="pink" num={best === null ? "–" : `${best}/24`} label="Best mock score" />
        <Stat tone="orange" num={`${streak(S)} 🔥`} label="Day streak" />
      </div>

      <div className={"card tipcard tc-" + tip.color}>
        <div className="tipicon">{tip.icon}</div>
        <div>
          <div className="eyebrow">Memory technique of the day</div>
          <h3>{tip.title}</h3>
          <p>{tip.what}</p>
          <a href="#/learn" className="small">See all techniques →</a>
        </div>
      </div>

      <div className="card">
        <div className="row spread"><h2>🎯 Exam readiness</h2><b>{r.score}%</b></div>
        <Bar value={r.score} tone={r.ready ? "good" : "rainbow"} />
        <Checklist checks={r.checks} />
        {r.ready && <p><Badge tone="good">EXAM READY</Badge> You meet every target – book your test!</p>}
      </div>

      <h2 className="section-title">📚 Your course</h2>
      <div className="grid g2">
        {DAYS.map((d) => {
          const unlocked = dayUnlocked(S, d.day), done = dayComplete(S, d.day), n = d.sections.length, rd = sectionsRead(S, d.day);
          const dc = S.dayCheck[d.day];
          return (
            <div key={d.day} className={`daycard t${d.day} ${unlocked ? "" : "locked"}`}>
              <div className="daytop">
                <span className="dayemoji">{DAY_EMOJI[d.day]}</span>
                <span className="dn">Day {d.day}</span>
                {done ? <Badge tone="good">✓ Complete</Badge> : !unlocked ? <Badge tone="lock">🔒 Locked</Badge> : rd ? <Badge tone="warn">In progress</Badge> : <Badge>Ready</Badge>}
              </div>
              <h3>{d.title}</h3>
              <p className="small muted">{d.subtitle} · ~{d.minutes} min</p>
              <Bar value={pct(rd, n)} tone={done ? "good" : "d" + d.day} />
              <p className="small muted">{rd}/{n} sections · Day check: {dc ? `${dc.passed ? "passed" : "not passed"} (best ${dc.best}%)` : "not taken"}</p>
              {unlocked
                ? <a className="btn daybtn" href={`#/day/${d.day}`}>{done ? "Review" : rd ? "Continue" : "Start"} Day {d.day}</a>
                : <span className="small muted">Complete Day {d.day - 1} to unlock</span>}
            </div>
          );
        })}
        <div className={`daycard t6 ${pu ? "" : "locked"}`}>
          <div className="daytop">
            <span className="dayemoji">🏆</span><span className="dn">Day 6+</span>
            {pu ? <Badge tone="good">Unlocked</Badge> : <Badge tone="lock">🔒 Locked</Badge>}
          </div>
          <h3>Question bank &amp; mock exams</h3>
          <p className="small muted">{QUESTIONS.length} questions · timed mocks · flashcards · spaced repetition</p>
          <Bar value={pct(b.mastered, b.total)} tone="good" />
          <p className="small muted">{b.seen}/{b.total} seen · {b.mastered} mastered · {S.mocks.length} mocks</p>
          {pu ? <a className="btn daybtn" href="#/practice">Go to practice</a> : <span className="small muted">Complete Day 5 to unlock</span>}
        </div>
      </div>
    </>
  );
}
