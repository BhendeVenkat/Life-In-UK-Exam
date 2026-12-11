import { useEffect, useMemo, useState } from "react";
import { useStore, update } from "../store.js";
import { DAYS, QUESTIONS, TOPICS, isMastered, recordAnswer, shuffle } from "../logic.js";
import { DAY_EMOJI } from "../components/ui.jsx";

/* Flip cards built from the question bank. "Knew it / Didn't" feeds the same spaced-repetition stats. */
export default function Flashcards() {
  const S = useStore();
  const [day, setDay] = useState(0);         // 0 = all chapters
  const [onlyWeak, setOnlyWeak] = useState(false);
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => {
    let list = QUESTIONS.filter((q) => (!day || q.day === day));
    if (onlyWeak) list = list.filter((q) => !isMastered(S, q.id));
    return shuffle(list).slice(0, 30);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day, onlyWeak, seed]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState({ y: 0, n: 0 });
  useEffect(() => { setI(0); setFlipped(false); setScore({ y: 0, n: 0 }); }, [deck]);

  const q = deck[i];
  const answer = (ok) => {
    update((st) => recordAnswer(st, q.id, ok));
    setScore((s) => ({ y: s.y + (ok ? 1 : 0), n: s.n + (ok ? 0 : 1) }));
    setFlipped(false); setI(i + 1);
  };

  return (
    <>
      <h1>🃏 Flashcards</h1>
      <div className="card row">
        <select value={day} onChange={(e) => setDay(+e.target.value)}>
          <option value={0}>All chapters</option>
          {DAYS.map((d) => <option key={d.day} value={d.day}>{DAY_EMOJI[d.day]} {TOPICS[d.day]}</option>)}
        </select>
        <label className="row small"><input type="checkbox" checked={onlyWeak} onChange={(e) => setOnlyWeak(e.target.checked)} /> Only cards I haven't mastered</label>
        <span className="small muted">Think of the answer, flip, then be honest!</span>
      </div>

      {!q ? (
        <div className="card center">
          <h2>{deck.length ? "🎉 Deck finished!" : "No cards to show"}</h2>
          {deck.length > 0 && <p>You knew <b>{score.y}</b> of {deck.length}.</p>}
          <button className="btn primary" onClick={() => setSeed(seed + 1)}>New deck</button>
        </div>
      ) : (
        <>
          <div className="small muted center">Card {i + 1} of {deck.length} · ✅ {score.y} · ❌ {score.n}</div>
          <div className={"flip " + (flipped ? "flipped" : "")} onClick={() => setFlipped(!flipped)}>
            <div className={"face front t" + q.day}>
              <div className="eyebrow">{DAY_EMOJI[q.day]} {TOPICS[q.day]}</div>
              <div className="fq">{q.type === "tf" ? "True or false? " : ""}{q.q}</div>
              <div className="small">Tap to flip</div>
            </div>
            <div className="face back">
              <div className="eyebrow">Answer</div>
              <div className="fa">{q.answer.map((x) => q.options[x]).join(" + ")}</div>
              <div className="small">{q.explain}</div>
            </div>
          </div>
          <div className="row center">
            {flipped ? (
              <>
                <button className="btn bad" onClick={() => answer(false)}>❌ Didn't know</button>
                <button className="btn good" onClick={() => answer(true)}>✅ Knew it</button>
              </>
            ) : <button className="btn primary" onClick={() => setFlipped(true)}>Show answer</button>}
          </div>
        </>
      )}
    </>
  );
}
