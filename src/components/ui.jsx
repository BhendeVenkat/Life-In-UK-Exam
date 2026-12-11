import { getState, update, go } from "../store.js";
import { KIND_LABEL, QMAP, TOPICS, newSession, pct } from "../logic.js";

export const DAY_EMOJI = { 1: "🇬🇧", 2: "🏰", 3: "⚙️", 4: "🎭", 5: "⚖️" };

export function Bar({ value, tone }) {
  return (
    <div className={"bar " + (tone || "")}>
      <span style={{ width: Math.max(0, Math.min(100, value)) + "%" }} />
    </div>
  );
}

export function Badge({ tone = "", children }) {
  return <span className={"badge " + tone}>{children}</span>;
}

export function Stat({ num, label, tone }) {
  return (
    <div className={"stat tone-" + tone}>
      <div className="num">{num}</div>
      <div className="lbl">{label}</div>
    </div>
  );
}

export function Ring({ value, size = 120, label }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="ring" role="img" aria-label={`${label} ${value}%`}>
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="50%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="12" />
      <circle cx="60" cy="60" r={r} fill="none" stroke="url(#ringGrad)" strokeWidth="12" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} transform="rotate(-90 60 60)" />
      <text x="60" y="58" textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff">{value}%</text>
      <text x="60" y="78" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,.85)">{label}</text>
    </svg>
  );
}

export function Checklist({ checks }) {
  return (
    <ul className="check">
      {checks.map((c) => (
        <li key={c.label} className={c.done ? "done" : ""}>
          {c.label} <span className="muted small">– {c.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export function startSession(kind, param = {}) {
  const S = getState();
  if (S.active && !confirm(`You have an unfinished ${KIND_LABEL[S.active.kind].toLowerCase()}. Discard it and start a new one?`)) {
    go("#/quiz");
    return;
  }
  const s = newSession(S, kind, param);
  if (!s) { alert("No questions available for this option right now."); return; }
  update((st) => { st.active = s; });
  go("#/quiz");
}

export function StartButton({ kind, day, n, className = "btn", children, disabled }) {
  const p = {};
  if (day) p.day = day;
  if (n) p.n = n;
  return <button className={className} disabled={disabled} onClick={() => startSession(kind, p)}>{children}</button>;
}

export function TopicBreakdown({ byDay }) {
  return (
    <div className="bars">
      {Object.keys(byDay).sort().map((d) => {
        const [c, t] = byDay[d];
        return (
          <div className="barrow" key={d}>
            <span>{DAY_EMOJI[d]} {TOPICS[d]}</span>
            <Bar value={pct(c, t)} tone={c === t ? "good" : "d" + d} />
            <span>{c}/{t}</span>
          </div>
        );
      })}
    </div>
  );
}

export function ReviewList({ results }) {
  return results.map((r, i) => {
    const q = QMAP[r.id];
    if (!q) return null;
    const yours = r.sel.length ? r.sel.map((x) => q.options[x]).join(" + ") : "(no answer)";
    return (
      <div className={"review " + (r.ok ? "ok" : "ko")} key={r.id + i}>
        <div className="muted small">Q{i + 1} · {TOPICS[q.day]}</div>
        <strong>{q.q}</strong>
        <div>{r.ok ? "✅" : "❌"} Your answer: {yours}</div>
        {!r.ok && <div>Correct answer: <strong>{q.answer.map((x) => q.options[x]).join(" + ")}</strong></div>}
        <div className="muted small">💡 {q.explain}</div>
      </div>
    );
  });
}

export function Confetti() {
  const colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7", "#ec4899"];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <i key={i} style={{ left: (i * 97) % 100 + "%", background: colors[i % colors.length], animationDelay: (i % 10) * 0.12 + "s" }} />
      ))}
    </div>
  );
}
