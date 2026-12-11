import { useState } from "react";
import { useStore, update, replaceState, loadState, STORE_KEY, go } from "../store.js";
import { DAYS, QUESTIONS, defaultState, localDate } from "../logic.js";
import { DAY_EMOJI } from "../components/ui.jsx";

export function Revise() {
  return (
    <>
      <h1>📄 Quick revision</h1>
      <p className="muted">Every key fact from the 5-day course on one page. Read it the night before and the morning of your test.
        {" "}<button className="btn small" onClick={() => window.print()}>Print</button></p>
      {DAYS.map((d) => (
        <div className={"card revise t" + d.day} key={d.day}>
          <h2 className="dayhead">{DAY_EMOJI[d.day]} Day {d.day}: {d.title}</h2>
          {d.sections.map((s) => (
            <div key={s.id}><h4>{s.title}</h4><ul>{s.facts.map((f) => <li key={f}>{f}</li>)}</ul></div>
          ))}
        </div>
      ))}
    </>
  );
}

export default function Settings() {
  const S = useStore();
  const [name, setName] = useState(S.profile.name);
  const [date, setDate] = useState(S.profile.examDate);

  const exportData = () => {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "life-in-uk-progress-" + localDate() + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const importData = (file) => {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const data = JSON.parse(rd.result);
        if (!data || data.version !== 1) throw new Error("bad");
        localStorage.setItem(STORE_KEY, JSON.stringify(data));
        replaceState(loadState());
        alert("Progress imported.");
        go("#/");
      } catch { alert("That file is not a valid progress backup."); }
    };
    rd.readAsText(file);
  };

  return (
    <>
      <h1>⚙️ Settings</h1>
      <form className="card" onSubmit={(e) => { e.preventDefault(); update((st) => { st.profile.name = name.trim(); st.profile.examDate = date; }); alert("Profile saved."); }}>
        <h2>Profile</h2>
        <label className="field">Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="field">Exam date <input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button className="btn primary">Save profile</button>
      </form>
      <div className="card">
        <h2>Course access</h2>
        <label className="row"><input type="checkbox" checked={S.settings.unlockAll} onChange={(e) => update((st) => { st.settings.unlockAll = e.target.checked; })} /> Unlock all days and the practice phase now</label>
        <p className="small muted">The course is designed to be followed in order. Only use this if you have already studied the handbook.</p>
      </div>
      <div className="card">
        <h2>Your data</h2>
        <p className="small muted">Progress is stored in this browser only. Export a backup to move it to your phone or another device.</p>
        <div className="row">
          <button className="btn" onClick={exportData}>⬇ Export progress</button>
          <label className="btn">⬆ Import progress <input type="file" accept="application/json" hidden onChange={(e) => e.target.files[0] && importData(e.target.files[0])} /></label>
          <button className="btn bad" onClick={() => { if (confirm("This deletes ALL your progress, including mock exam history. Continue?")) { replaceState(defaultState()); go("#/"); } }}>Reset all progress</button>
        </div>
      </div>
      <div className="card">
        <h2>About</h2>
        <p className="small">{QUESTIONS.length} questions across {DAYS.length} chapters · {DAYS.reduce((t, d) => t + d.sections.length, 0)} reading sections.</p>
        <p className="small muted">The official test is based on the handbook <em>Life in the United Kingdom: A Guide for New Residents</em> (3rd edition).
          This trainer follows its chapters; reading the official handbook alongside it is recommended. No course can guarantee a result – but consistently
          scoring 24/24 on varied mock exams is the strongest sign you are ready.</p>
      </div>
    </>
  );
}
