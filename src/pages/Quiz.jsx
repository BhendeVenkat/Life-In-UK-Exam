import { useEffect, useState } from "react";
import { useStore, update, go } from "../store.js";
import { KIND_LABEL, QMAP, TOPICS, finishSession, fmtTime, isCorrect, pct, recordAnswer, toggleAnswer } from "../logic.js";
import { Bar } from "../components/ui.jsx";

const LETTERS = ["A", "B", "C", "D", "E"];
const typeLabel = (q) => (q.type === "multi" ? "Select TWO answers" : q.type === "tf" ? "True or false?" : "Select ONE answer");

function finish() { update((S) => finishSession(S)); go("#/results"); }

export default function Quiz() {
  const S = useStore();
  const s = S.active;
  const [, tick] = useState(0);

  // exam countdown
  useEffect(() => {
    if (!s || s.mode !== "exam") return;
    const h = setInterval(() => {
      if (Date.now() >= S.active?.deadline) { clearInterval(h); alert("Time is up! Your exam will now be submitted."); finish(); }
      else tick((x) => x + 1);
    }, 1000);
    return () => clearInterval(h);
  }, [s?.startedAt]);

  const q = s ? QMAP[s.ids[s.idx]] : null;
  const sel = (s && s.answers[q.id]) || [];
  const checked = !!(s && s.checked[q.id]);
  const last = s && s.idx === s.ids.length - 1;

  const select = (oi) => {
    if (s.mode === "practice" && checked) return;
    update(() => { s.answers[q.id] = toggleAnswer(q, s.answers[q.id], oi); });
  };
  const check = () => {
    if (checked || sel.length !== q.answer.length) return;
    update((st) => { s.checked[q.id] = true; recordAnswer(st, q.id, isCorrect(q, sel)); });
  };
  const move = (i) => { update(() => { s.idx = i; }); window.scrollTo(0, 0); };
  const submit = () => {
    const un = s.ids.filter((id) => !(s.answers[id] || []).length).length;
    const fl = Object.values(s.flagged).filter(Boolean).length;
    if (confirm((un ? `${un} question(s) unanswered. ` : "") + (fl ? `${fl} flagged. ` : "") + "Submit your exam now?")) finish();
  };

  // keyboard shortcuts
  useEffect(() => {
    if (!s) return;
    const onKey = (e) => {
      if (e.target.matches("input, textarea, select")) return;
      const k = e.key;
      if (/^[1-5]$/.test(k)) {
        const order = s.orders[q.id], pos = +k - 1;
        if (pos < order.length) { e.preventDefault(); select(order[pos]); }
      } else if (k === "Enter") {
        e.preventDefault();
        if (s.mode === "practice") checked ? (last ? finish() : move(s.idx + 1)) : check();
        else last ? submit() : move(s.idx + 1);
      } else if (s.mode === "exam" && k === "ArrowRight" && !last) move(s.idx + 1);
      else if (s.mode === "exam" && k === "ArrowLeft" && s.idx > 0) move(s.idx - 1);
      else if (s.mode === "exam" && (k === "f" || k === "F")) update(() => { s.flagged[q.id] = !s.flagged[q.id]; });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!s) return <div className="card"><h2>No quiz in progress</h2><a className="btn primary" href="#/practice">Go to practice</a></div>;

  const total = s.ids.length;
  const title = KIND_LABEL[s.kind] + (s.param?.day ? " · " + TOPICS[s.param.day] : "");
  const options = s.orders[q.id].map((oi, k) => {
    let cls = "";
    if (s.mode === "practice" && checked) {
      const isAns = q.answer.includes(oi), picked = sel.includes(oi);
      cls = isAns && picked ? "correct" : picked ? "wrong" : isAns ? "missed" : "";
    } else if (sel.includes(oi)) cls = "selected";
    return (
      <button key={oi} className={"opt " + cls} onClick={() => select(oi)} disabled={s.mode === "practice" && checked}>
        <span className={"key k" + k}>{LETTERS[k]}</span><span>{q.options[oi]}</span>
      </button>
    );
  });

  if (s.mode === "exam") {
    const answered = s.ids.filter((id) => (s.answers[id] || []).length).length;
    const left = Math.max(0, Math.round((s.deadline - Date.now()) / 1000));
    return (
      <div className={"card quiz t" + QMAP[s.ids[s.idx]].day}>
        <div className="qhead">
          <div><b>{title}</b><div className="small muted">Question {s.idx + 1} of {total} · {answered} answered</div></div>
          <div className={"timer " + (left < 300 ? "low" : "")}>⏱ {fmtTime(left)}</div>
        </div>
        <Bar value={pct(answered, total)} tone="rainbow" />
        <div className="qtype">{typeLabel(q)}</div>
        <div className="qtext">{q.q}</div>
        <div className="opts">{options}</div>
        <div className="row spread actions">
          <div className="row">
            <button className="btn" onClick={() => move(s.idx - 1)} disabled={s.idx === 0}>← Prev</button>
            <button className="btn" onClick={() => update(() => { s.flagged[q.id] = !s.flagged[q.id]; })}>{s.flagged[q.id] ? "⚑ Unflag" : "⚐ Flag"}</button>
          </div>
          <div className="row">
            {!last && <button className="btn primary" onClick={() => move(s.idx + 1)}>Next →</button>}
            <button className={"btn " + (last ? "primary" : "")} onClick={submit}>Submit exam</button>
          </div>
        </div>
        <div className="qnav">
          {s.ids.map((id, i) => (
            <button key={id} onClick={() => move(i)}
              className={[(s.answers[id] || []).length ? "answered" : "", i === s.idx ? "current" : "", s.flagged[id] ? "flagged" : ""].join(" ")}>{i + 1}</button>
          ))}
        </div>
        <p className="small muted keys">Keys: <kbd>1</kbd>–<kbd>4</kbd> select · <kbd>←</kbd>/<kbd>→</kbd> move · <kbd>F</kbd> flag</p>
      </div>
    );
  }

  const ok = checked && isCorrect(q, sel);
  return (
    <div className={"card quiz t" + q.day}>
      <div className="qhead">
        <div><b>{title}</b><div className="small muted">Question {s.idx + 1} of {total}</div></div>
        <a className="btn small" href="#/practice">Pause</a>
      </div>
      <Bar value={pct(Object.keys(s.checked).length, total)} tone="rainbow" />
      <div className="qtype">{typeLabel(q)}</div>
      <div className="qtext">{q.q}</div>
      <div className="opts">{options}</div>
      {checked && (
        <div className={"feedback " + (ok ? "good" : "bad")}>
          <b>{ok ? "🎉 Correct!" : "❌ Not quite."}</b> {q.explain}
        </div>
      )}
      <div className="row spread actions">
        <span className="small muted keys">Keys: <kbd>1</kbd>–<kbd>4</kbd> select · <kbd>Enter</kbd> {checked ? "next" : "check"}</span>
        {checked
          ? <button className="btn primary" onClick={() => (last ? finish() : move(s.idx + 1))}>{last ? "See results" : "Next question →"}</button>
          : <button className="btn primary" onClick={check} disabled={sel.length !== q.answer.length}>Check answer</button>}
      </div>
    </div>
  );
}
