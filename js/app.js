/* Life in the UK Trainer – single-page app (no build step, no dependencies).
 * All progress is stored in localStorage under STORE_KEY.
 */
(function () {
  "use strict";

  const DAYS = window.LIUK_DAYS;
  const QS = window.LIUK_QUESTIONS;
  const TOPICS = window.LIUK_TOPICS;
  const QMAP = Object.fromEntries(QS.map((q) => [q.id, q]));

  const STORE_KEY = "liuk.v1";
  const MASTER_BOX = 3;            // correct 3 times in a row = mastered
  const DAYCHECK_N = 12;           // questions in an end-of-day check
  const DAYCHECK_PASS = 0.8;       // 80% to unlock the next day
  const MOCK_N = 24;
  const MOCK_SECONDS = 45 * 60;
  const MOCK_PASS = 18;            // real exam pass mark (75%)
  const READY_MOCKS = 3;           // last N mocks must be perfect
  const READY_MASTERY = 0.95;      // share of bank mastered

  /* ---------------- state ---------------- */
  function defaultState() {
    return {
      version: 1,
      profile: { name: "", examDate: "", startedAt: Date.now() },
      reading: {},        // sectionId -> timestamp
      dayCheck: {},       // day -> {passed, best, attempts}
      q: {},              // questionId -> {seen, correct, wrong, box, last}
      mocks: [],          // {date, score, total, seconds, byDay, ids, answers}
      activity: {},       // YYYY-MM-DD -> {a: answered, c: correct, r: sections read}
      settings: { unlockAll: false },
      active: null,       // in-progress quiz session
      last: null          // last finished session result
    };
  }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && s.version === 1) {
        const d = defaultState();
        return Object.assign(d, s, { settings: Object.assign(d.settings, s.settings || {}), profile: Object.assign(d.profile, s.profile || {}) });
      }
    } catch (e) { /* ignore corrupt data */ }
    return defaultState();
  }
  let S = load();
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }

  /* ---------------- helpers ---------------- */
  const app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);
  const z = (n) => String(n).padStart(2, "0");
  const localDate = (d = new Date()) => d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  const fmtTime = (sec) => Math.floor(sec / 60) + ":" + z(Math.max(0, sec % 60));
  const fmtDate = (ts) => new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function bar(p, cls = "") { return `<div class="progress ${cls}"><span style="width:${Math.max(0, Math.min(100, p))}%"></span></div>`; }
  const LETTERS = ["A", "B", "C", "D", "E"];

  /* ---------------- progress model ---------------- */
  const dayObj = (d) => DAYS.find((x) => x.day === d);
  const sectionsRead = (d) => dayObj(d).sections.filter((s) => S.reading[s.id]).length;
  const readingDone = (d) => sectionsRead(d) === dayObj(d).sections.length;
  const dayComplete = (d) => readingDone(d) && !!(S.dayCheck[d] && S.dayCheck[d].passed);
  const dayUnlocked = (d) => S.settings.unlockAll || d === 1 || dayComplete(d - 1);
  const practiceUnlocked = () => S.settings.unlockAll || dayComplete(5);
  const daysComplete = () => DAYS.filter((d) => dayComplete(d.day)).length;
  const qStat = (id) => S.q[id] || { seen: 0, correct: 0, wrong: 0, box: 0, last: 0 };
  const isMastered = (id) => qStat(id).box >= MASTER_BOX;
  function bankStats(day) {
    const list = day ? QS.filter((q) => q.day === day) : QS;
    let seen = 0, mastered = 0, correct = 0, answered = 0;
    list.forEach((q) => {
      const s = qStat(q.id);
      if (s.seen) seen++;
      if (s.box >= MASTER_BOX) mastered++;
      correct += s.correct; answered += s.seen;
    });
    return { total: list.length, seen, mastered, correct, answered };
  }
  function logActivity(field) {
    const k = localDate();
    const a = S.activity[k] || { a: 0, c: 0, r: 0 };
    a[field] = (a[field] || 0) + 1;
    S.activity[k] = a;
  }
  function recordAnswer(id, ok) {
    const s = Object.assign({ seen: 0, correct: 0, wrong: 0, box: 0, last: 0 }, S.q[id]);
    s.seen++;
    if (ok) { s.correct++; s.box = Math.min(5, s.box + 1); } else { s.wrong++; s.box = 0; }
    s.last = Date.now();
    S.q[id] = s;
    logActivity("a");
    if (ok) logActivity("c");
  }
  function streak() {
    let n = 0; const d = new Date();
    if (!S.activity[localDate(d)]) d.setDate(d.getDate() - 1); // today not started yet – count up to yesterday
    while (S.activity[localDate(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function readiness() {
    const b = bankStats();
    const last = S.mocks.slice(-READY_MOCKS);
    const perfect = last.length === READY_MOCKS && last.every((m) => m.score === m.total);
    const checks = [
      { label: "Complete all 5 reading days", done: daysComplete() === 5, detail: `${daysComplete()}/5 days` },
      { label: "Answer every question in the bank at least once", done: b.seen === b.total, detail: `${b.seen}/${b.total}` },
      { label: `Master ${Math.round(READY_MASTERY * 100)}% of the bank (3 correct in a row)`, done: b.mastered >= Math.ceil(READY_MASTERY * b.total), detail: `${pct(b.mastered, b.total)}% mastered` },
      { label: `Score 24/24 on your last ${READY_MOCKS} mock exams`, done: perfect, detail: last.length ? last.map((m) => m.score + "/" + m.total).join(", ") : "no mocks yet" }
    ];
    const mockAvg = S.mocks.length ? last.reduce((t, m) => t + m.score / m.total, 0) / READY_MOCKS : 0;
    const score = Math.round(20 * (daysComplete() / 5) + 40 * (b.mastered / b.total) + 40 * mockAvg);
    return { checks, score: Math.min(100, score), ready: checks.every((c) => c.done) };
  }

  /* ---------------- question selection ---------------- */
  const WEIGHTS = [6, 4, 3, 1.5, 1, 0.6];
  function weight(id) { const s = qStat(id); return s.seen ? WEIGHTS[s.box] : 3; }
  function weightedPick(ids, n, avoid) {
    let pool = ids.slice();
    if (avoid && pool.length - pool.filter((i) => avoid.has(i)).length >= n) pool = pool.filter((i) => !avoid.has(i));
    const out = [];
    while (out.length < n && pool.length) {
      const total = pool.reduce((t, id) => t + weight(id), 0);
      let r = Math.random() * total, k = 0;
      for (; k < pool.length - 1; k++) { r -= weight(pool[k]); if (r <= 0) break; }
      out.push(pool[k]); pool.splice(k, 1);
    }
    return out;
  }
  function buildMock() {
    // quotas proportional to chapter size (largest-remainder method)
    const sizes = DAYS.map((d) => QS.filter((q) => q.day === d.day).length);
    const total = sizes.reduce((a, b) => a + b, 0);
    const raw = sizes.map((s) => (s * MOCK_N) / total);
    const quota = raw.map(Math.floor);
    let rest = MOCK_N - quota.reduce((a, b) => a + b, 0);
    raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]).slice(0, rest).forEach(([, i]) => quota[i]++);
    const lastMock = S.mocks[S.mocks.length - 1];
    const avoid = new Set(lastMock ? lastMock.ids : []);
    let ids = [];
    DAYS.forEach((d, i) => { ids = ids.concat(weightedPick(QS.filter((q) => q.day === d.day).map((q) => q.id), quota[i], avoid)); });
    return shuffle(ids);
  }
  function buildIds(kind, param) {
    const all = QS.map((q) => q.id);
    if (kind === "daycheck") return weightedPick(QS.filter((q) => q.day === param.day).map((q) => q.id), DAYCHECK_N);
    if (kind === "topic") {
      const ids = QS.filter((q) => q.day === param.day).map((q) => q.id);
      return param.n === "all" ? shuffle(ids) : weightedPick(ids, param.n);
    }
    if (kind === "review") {
      return QS.filter((q) => { const s = qStat(q.id); return s.seen && s.box < MASTER_BOX; })
        .sort((a, b) => qStat(a.id).box - qStat(b.id).box || qStat(a.id).last - qStat(b.id).last)
        .slice(0, 20).map((q) => q.id);
    }
    if (kind === "new") return shuffle(QS.filter((q) => !qStat(q.id).seen).map((q) => q.id)).slice(0, 20);
    if (kind === "quick") return weightedPick(all, 10);
    if (kind === "mock") return buildMock();
    return [];
  }
  const KIND_LABEL = { daycheck: "Day check", topic: "Topic practice", review: "Review mistakes", new: "New questions", quick: "Quick 10", mock: "Mock exam" };

  /* ---------------- sessions ---------------- */
  function startSession(kind, param = {}) {
    if (S.active && !confirm("You have an unfinished " + KIND_LABEL[S.active.kind].toLowerCase() + ". Discard it and start a new one?")) {
      location.hash = "#/quiz"; return;
    }
    const ids = buildIds(kind, param);
    if (!ids.length) { alert("No questions available for this option right now."); return; }
    const orders = {};
    ids.forEach((id) => {
      const q = QMAP[id];
      orders[id] = q.type === "tf" ? [0, 1] : shuffle(q.options.map((_, i) => i));
    });
    S.active = {
      kind, param, mode: kind === "mock" ? "exam" : "practice",
      ids, orders, idx: 0, answers: {}, checked: {}, flagged: {},
      startedAt: Date.now(), deadline: kind === "mock" ? Date.now() + MOCK_SECONDS * 1000 : null
    };
    save();
    location.hash = "#/quiz";
  }
  const isCorrect = (q, sel) => !!sel && sel.length === q.answer.length && q.answer.every((a) => sel.includes(a));

  function finishSession() {
    const s = S.active; if (!s) return;
    const results = s.ids.map((id) => ({ id, sel: s.answers[id] || [], ok: isCorrect(QMAP[id], s.answers[id]) }));
    if (s.mode === "exam") results.forEach((r) => recordAnswer(r.id, r.ok)); // practice answers were recorded on "Check"
    const score = results.filter((r) => r.ok).length;
    const seconds = Math.round((Date.now() - s.startedAt) / 1000);
    const byDay = {};
    results.forEach((r) => { const d = QMAP[r.id].day; byDay[d] = byDay[d] || [0, 0]; byDay[d][1]++; if (r.ok) byDay[d][0]++; });
    const res = { kind: s.kind, param: s.param, score, total: results.length, seconds, byDay, results, date: Date.now() };
    if (s.kind === "mock") {
      S.mocks.push({ date: res.date, score, total: res.total, seconds: Math.min(seconds, MOCK_SECONDS), byDay, ids: s.ids, answers: s.answers });
      res.mockIndex = S.mocks.length - 1;
    }
    if (s.kind === "daycheck") {
      const d = s.param.day;
      const dc = S.dayCheck[d] || { passed: false, best: 0, attempts: 0 };
      dc.attempts++; dc.best = Math.max(dc.best, pct(score, res.total));
      if (score / res.total >= DAYCHECK_PASS) dc.passed = true;
      S.dayCheck[d] = dc;
      res.passed = score / res.total >= DAYCHECK_PASS;
    }
    S.last = res; S.active = null; save();
    location.hash = "#/results";
  }

  /* ---------------- views ---------------- */
  let timerHandle = null;
  function setNav(name) { document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === name)); }

  function nextAction() {
    if (S.active) return { href: "#/quiz", label: "Resume " + KIND_LABEL[S.active.kind] };
    for (const d of DAYS) {
      if (!dayComplete(d.day)) return { href: "#/day/" + d.day, label: (sectionsRead(d.day) ? "Continue" : "Start") + " Day " + d.day };
    }
    const b = bankStats();
    if (b.seen < b.total) return { href: "#/practice", label: "Practise new questions" };
    return { href: "#/practice", label: "Take a mock exam" };
  }

  function viewHome() {
    setNav("home");
    const r = readiness(), b = bankStats(), na = nextAction();
    const best = S.mocks.length ? Math.max(...S.mocks.map((m) => m.score)) : null;
    let countdown = "";
    if (S.profile.examDate) {
      const days = Math.ceil((new Date(S.profile.examDate + "T00:00:00") - new Date(localDate() + "T00:00:00")) / 86400000);
      countdown = days >= 0 ? `<span class="badge warn">Exam in ${days} day${days === 1 ? "" : "s"}</span>` : `<span class="badge lock">Exam date passed</span>`;
    }
    const onboarding = !S.profile.name ? `
      <div class="card">
        <h2>Welcome! Let's set you up</h2>
        <p class="muted">Optional – used for your dashboard and exam countdown.</p>
        <form id="onb" class="row">
          <input type="text" name="name" placeholder="Your first name" required>
          <label class="small muted">Exam date <input type="date" name="examDate"></label>
          <button class="btn primary">Save</button>
        </form>
      </div>` : "";
    const dayCards = DAYS.map((d) => {
      const unlocked = dayUnlocked(d.day), done = dayComplete(d.day), n = d.sections.length, rd = sectionsRead(d.day);
      const dc = S.dayCheck[d.day];
      const status = done ? `<span class="badge good">Complete</span>` : !unlocked ? `<span class="badge lock">🔒 Locked</span>` : rd ? `<span class="badge warn">In progress</span>` : `<span class="badge">Ready</span>`;
      return `<div class="card daycard ${unlocked ? "" : "locked"}">
        <div class="row spread"><span class="dn">Day ${d.day} · Reading</span>${status}</div>
        <h3>${esc(d.title)}</h3>
        <div class="small muted">${esc(d.subtitle)} · ~${d.minutes} min</div>
        ${bar(pct(rd, n), done ? "good" : "")}
        <div class="small muted">${rd}/${n} sections read · Day check: ${dc ? (dc.passed ? "passed" : "not passed") + " (best " + dc.best + "%)" : "not taken"}</div>
        ${unlocked ? `<a class="btn ${done ? "" : "primary"} small" href="#/day/${d.day}">${done ? "Review" : rd ? "Continue" : "Start"} Day ${d.day}</a>` : `<span class="small muted">Complete Day ${d.day - 1} to unlock</span>`}
      </div>`;
    }).join("");
    const pu = practiceUnlocked();
    return `
      ${onboarding}
      ${S.active ? `<div class="flash">⏸ You have an unfinished <strong>${KIND_LABEL[S.active.kind]}</strong>. <a href="#/quiz">Resume it</a></div>` : ""}
      <div class="card hero">
        <div class="row spread">
          <div>
            <h1>${S.profile.name ? "Welcome back, " + esc(S.profile.name) : "Life in the UK – 5-Day Course"}</h1>
            <div class="muted">5 days of reading, then unlimited practice and mock exams until you score 24/24 every time.</div>
          </div>
          ${countdown}
        </div>
        <div class="row" style="margin-top:1rem"><a class="btn" href="${na.href}">▶ ${esc(na.label)}</a></div>
      </div>
      <div class="grid grid-4">
        <div class="card stat"><div class="num">${daysComplete()}/5</div><div class="lbl">Reading days complete</div></div>
        <div class="card stat"><div class="num">${pct(b.mastered, b.total)}%</div><div class="lbl">Question bank mastered</div></div>
        <div class="card stat"><div class="num">${best === null ? "–" : best + "/24"}</div><div class="lbl">Best mock score</div></div>
        <div class="card stat"><div class="num">${streak()}🔥</div><div class="lbl">Day study streak</div></div>
      </div>
      <div class="card">
        <div class="row spread"><h2>Exam readiness</h2><strong>${r.score}%</strong></div>
        ${bar(r.score, r.ready ? "good" : "")}
        <ul class="check" style="margin-top:.8rem">${r.checks.map((c) => `<li class="${c.done ? "done" : ""}">${esc(c.label)} <span class="small muted">– ${esc(c.detail)}</span></li>`).join("")}</ul>
        ${r.ready ? `<p><span class="badge good">EXAM READY</span> You meet every readiness target. Book your test!</p>` : ""}
      </div>
      <h2>Your course</h2>
      <div class="grid grid-2">
        ${dayCards}
        <div class="card daycard ${pu ? "" : "locked"}">
          <div class="row spread"><span class="dn">Day 6 onwards · Practice</span>${pu ? `<span class="badge">Unlocked</span>` : `<span class="badge lock">🔒 Locked</span>`}</div>
          <h3>Question bank &amp; mock exams</h3>
          <div class="small muted">${QS.length} multiple-choice questions · timed 24-question mocks · spaced-repetition review</div>
          ${bar(pct(b.mastered, b.total), "good")}
          <div class="small muted">${b.seen}/${b.total} seen · ${b.mastered} mastered · ${S.mocks.length} mocks taken</div>
          ${pu ? `<a class="btn primary small" href="#/practice">Go to practice</a>` : `<span class="small muted">Complete Day 5 to unlock</span>`}
        </div>
      </div>`;
  }

  function viewDay(d) {
    setNav("home");
    const day = dayObj(d);
    if (!day) return viewNotFound();
    if (!dayUnlocked(d)) return `<div class="card"><h2>🔒 Day ${d} is locked</h2><p>Finish the reading and pass the day check for Day ${d - 1} first.</p><a class="btn primary" href="#/day/${d - 1}">Go to Day ${d - 1}</a></div>`;
    const n = day.sections.length, rd = sectionsRead(d), dc = S.dayCheck[d];
    const sections = day.sections.map((s, i) => `
      <section class="section" id="${s.id}">
        <div class="row spread"><h2>${i + 1}. ${esc(s.title)}</h2>${S.reading[s.id] ? `<span class="read-tick">✓ Read</span>` : ""}</div>
        ${s.body}
        <div class="facts"><h4>★ Key facts to memorise</h4><ul>${s.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>
        <button class="btn ${S.reading[s.id] ? "" : "primary"}" data-read="${s.id}">${S.reading[s.id] ? "Mark as unread" : "✓ Mark section as read"}</button>
      </section>`).join("");
    return `
      <div class="card">
        <div class="row spread"><span class="badge">Day ${d} of 5</span><span class="small muted">~${day.minutes} min reading</span></div>
        <h1>${esc(day.title)}</h1>
        <p class="muted">${esc(day.subtitle)}</p>
        ${bar(pct(rd, n), rd === n ? "good" : "")}
        <p class="small muted">${rd}/${n} sections read</p>
        <div class="toc">${day.sections.map((s, i) => `<a href="#/day/${d}" data-jump="${s.id}">${S.reading[s.id] ? "✓" : "○"} ${i + 1}. ${esc(s.title)}</a>`).join("")}</div>
      </div>
      <div class="card">${sections}</div>
      <div class="card">
        <h2>End-of-day check</h2>
        <p>${DAYCHECK_N} questions from today's material. Score at least ${Math.round(DAYCHECK_PASS * 100)}% to complete Day ${d}${d < 5 ? " and unlock Day " + (d + 1) : " and unlock the practice phase"}.</p>
        ${dc ? `<p class="small">Attempts: ${dc.attempts} · Best: ${dc.best}% · ${dc.passed ? '<span class="badge good">Passed</span>' : '<span class="badge bad">Not passed yet</span>'}</p>` : ""}
        ${readingDone(d) || S.settings.unlockAll ? `<button class="btn primary" data-start="daycheck" data-day="${d}">Start Day ${d} check</button>` : `<p class="muted small">Mark all ${n} sections as read to unlock the check.</p>`}
        ${dayComplete(d) ? (d < 5 ? ` <a class="btn" href="#/day/${d + 1}">Go to Day ${d + 1} →</a>` : ` <a class="btn" href="#/practice">Go to practice →</a>`) : ""}
      </div>`;
  }

  function viewPractice() {
    setNav("practice");
    if (!practiceUnlocked()) {
      return `<div class="card"><h1>🔒 Practice phase</h1><p>The question bank and mock exams unlock after you complete all 5 reading days (${daysComplete()}/5 done).</p>
        <p class="small muted">Already studied the handbook? You can unlock everything in <a href="#/settings">Settings</a>.</p>
        <a class="btn primary" href="${nextAction().href}">${esc(nextAction().label)}</a></div>`;
    }
    const b = bankStats(), r = readiness();
    const due = QS.filter((q) => { const s = qStat(q.id); return s.seen && s.box < MASTER_BOX; }).length;
    const unseen = b.total - b.seen;
    const topics = DAYS.map((d) => {
      const t = bankStats(d.day);
      return `<div class="card">
        <div class="row spread"><h3>${esc(TOPICS[d.day])}</h3><span class="small muted">${t.total} Qs</span></div>
        ${bar(pct(t.mastered, t.total), "good")}
        <div class="small muted">${t.mastered}/${t.total} mastered · accuracy ${t.answered ? pct(t.correct, t.answered) + "%" : "–"}</div>
        <div class="row" style="margin-top:.6rem">
          <button class="btn small" data-start="topic" data-day="${d.day}" data-n="10">10 Qs</button>
          <button class="btn small" data-start="topic" data-day="${d.day}" data-n="20">20 Qs</button>
          <button class="btn small" data-start="topic" data-day="${d.day}" data-n="all">All ${t.total}</button>
        </div></div>`;
    }).join("");
    return `
      <h1>Practice</h1>
      <div class="card hero">
        <h2>📝 Mock exam</h2>
        <p class="muted">${MOCK_N} questions · ${MOCK_SECONDS / 60} minutes · no feedback until you submit – just like the real test. Pass mark ${MOCK_PASS}/24, but your target is 24/24.</p>
        <button class="btn" data-start="mock">Start mock exam</button>
      </div>
      <div class="grid grid-3">
        <div class="card"><h3>🔁 Review mistakes</h3><p class="small muted">${due} question${due === 1 ? "" : "s"} you got wrong or haven't mastered yet. Most-missed first.</p>
          <button class="btn ${due ? "primary" : ""}" data-start="review" ${due ? "" : "disabled"}>Review ${Math.min(20, due)}</button></div>
        <div class="card"><h3>🆕 New questions</h3><p class="small muted">${unseen} question${unseen === 1 ? "" : "s"} you have never answered.</p>
          <button class="btn" data-start="new" ${unseen ? "" : "disabled"}>Practise ${Math.min(20, unseen)}</button></div>
        <div class="card"><h3>⚡ Quick 10</h3><p class="small muted">Ten questions from the whole bank, weighted towards your weak spots.</p>
          <button class="btn" data-start="quick">Start</button></div>
      </div>
      <h2>Practice by chapter</h2>
      <div class="grid grid-2">${topics}</div>
      <div class="card"><div class="row spread"><h3>Readiness</h3><strong>${r.score}%</strong></div>${bar(r.score, r.ready ? "good" : "")}
        <ul class="check" style="margin-top:.6rem">${r.checks.map((c) => `<li class="${c.done ? "done" : ""}">${esc(c.label)} <span class="small muted">– ${esc(c.detail)}</span></li>`).join("")}</ul></div>`;
  }

  function optionButtons(q, s, reveal) {
    const sel = s.answers[q.id] || [];
    return s.orders[q.id].map((oi, k) => {
      let cls = "";
      if (reveal) {
        const isAns = q.answer.includes(oi), picked = sel.includes(oi);
        cls = isAns && picked ? "correct" : picked ? "wrong" : isAns ? "missed" : "";
      } else if (sel.includes(oi)) cls = "selected";
      return `<button class="opt ${cls}" data-opt="${oi}" ${reveal ? "disabled" : ""}><span class="key">${LETTERS[k]}</span><span>${esc(q.options[oi])}</span></button>`;
    }).join("");
  }
  function typeLabel(q) { return q.type === "multi" ? "Select TWO answers" : q.type === "tf" ? "True or false?" : "Select ONE answer"; }

  function viewQuiz() {
    setNav("practice");
    const s = S.active;
    if (!s) return `<div class="card"><h2>No quiz in progress</h2><a class="btn primary" href="#/practice">Go to practice</a></div>`;
    const q = QMAP[s.ids[s.idx]];
    const total = s.ids.length, sel = s.answers[q.id] || [];
    const answeredCount = s.ids.filter((id) => (s.answers[id] || []).length).length;
    const title = KIND_LABEL[s.kind] + (s.param && s.param.day ? " · " + TOPICS[s.param.day] : "");
    if (s.mode === "exam") {
      return `
        <div class="card">
          <div class="qhead"><div><strong>${esc(title)}</strong><div class="small muted">Question ${s.idx + 1} of ${total} · ${answeredCount} answered</div></div>
            <div class="timer" id="timer">--:--</div></div>
          ${bar(pct(answeredCount, total))}
          <div class="qtype" style="margin-top:1rem">${typeLabel(q)}</div>
          <div class="qtext">${esc(q.q)}</div>
          <div class="opts">${optionButtons(q, s, false)}</div>
          <div class="row spread" style="margin-top:1rem">
            <div class="row">
              <button class="btn" data-act="prev" ${s.idx === 0 ? "disabled" : ""}>← Prev</button>
              <button class="btn" data-act="flag">${s.flagged[q.id] ? "⚑ Unflag" : "⚐ Flag"}</button>
            </div>
            <div class="row">
              ${s.idx < total - 1 ? `<button class="btn primary" data-act="next">Next →</button>` : ""}
              <button class="btn ${s.idx === total - 1 ? "primary" : ""}" data-act="submit">Submit exam</button>
            </div>
          </div>
          <div class="qnav">${s.ids.map((id, i) => `<button data-goto="${i}" class="${(s.answers[id] || []).length ? "answered" : ""} ${i === s.idx ? "current" : ""} ${s.flagged[id] ? "flagged" : ""}">${i + 1}</button>`).join("")}</div>
          <p class="small muted" style="margin-top:.8rem">Keys: <span class="kbd">1</span>–<span class="kbd">4</span> select · <span class="kbd">←</span>/<span class="kbd">→</span> move · <span class="kbd">F</span> flag</p>
        </div>`;
    }
    const checked = !!s.checked[q.id];
    const ok = checked && isCorrect(q, sel);
    const need = q.answer.length;
    return `
      <div class="card">
        <div class="qhead"><div><strong>${esc(title)}</strong><div class="small muted">Question ${s.idx + 1} of ${total}</div></div>
          <a class="btn small" href="#/practice" data-act="leave">Pause</a></div>
        ${bar(pct(Object.keys(s.checked).length, total))}
        <div class="qtype" style="margin-top:1rem">${typeLabel(q)}</div>
        <div class="qtext">${esc(q.q)}</div>
        <div class="opts">${optionButtons(q, s, checked)}</div>
        ${checked ? `<div class="feedback ${ok ? "good" : "bad"}"><strong>${ok ? "✓ Correct!" : "✗ Not quite."}</strong> ${esc(q.explain)}</div>` : ""}
        <div class="row spread" style="margin-top:1rem">
          <span class="small muted">Keys: <span class="kbd">1</span>–<span class="kbd">4</span> select · <span class="kbd">Enter</span> ${checked ? "next" : "check"}</span>
          ${checked
            ? `<button class="btn primary" data-act="${s.idx < total - 1 ? "next" : "finish"}">${s.idx < total - 1 ? "Next question →" : "See results"}</button>`
            : `<button class="btn primary" data-act="check" ${sel.length === need ? "" : "disabled"}>Check answer</button>`}
        </div>
      </div>`;
  }

  function reviewList(results) {
    return results.map((r, i) => {
      const q = QMAP[r.id]; if (!q) return "";
      const yours = r.sel.length ? r.sel.map((x) => q.options[x]).join(" + ") : "(no answer)";
      return `<div class="review-item ${r.ok ? "ok" : "ko"}">
        <div class="small muted">Q${i + 1} · ${esc(TOPICS[q.day])}</div>
        <strong>${esc(q.q)}</strong>
        <div>${r.ok ? "✓" : "✗"} Your answer: ${esc(yours)}</div>
        ${r.ok ? "" : `<div>Correct answer: <strong>${esc(q.answer.map((x) => q.options[x]).join(" + "))}</strong></div>`}
        <div class="small muted">${esc(q.explain)}</div></div>`;
    }).join("");
  }

  function topicBreakdown(byDay) {
    return `<div class="bars">${Object.keys(byDay).sort().map((d) => {
      const [c, t] = byDay[d];
      return `<div class="bar"><span>${esc(TOPICS[d])}</span>${bar(pct(c, t), c === t ? "good" : "")}<span>${c}/${t}</span></div>`;
    }).join("")}</div>`;
  }

  function viewResults() {
    setNav("practice");
    const r = S.last;
    if (!r) return `<div class="card"><h2>No results yet</h2><a class="btn primary" href="#/practice">Practise</a></div>`;
    const p = pct(r.score, r.total);
    let verdict = "", actions = "";
    if (r.kind === "mock") {
      const pass = r.score >= MOCK_PASS;
      verdict = r.score === r.total ? `<span class="badge good">PERFECT – 24/24</span>` : pass ? `<span class="badge good">PASS</span> <span class="small muted">Real pass mark is ${MOCK_PASS}/24 – keep going until you get 24/24 consistently.</span>` : `<span class="badge bad">FAIL</span> <span class="small muted">You need ${MOCK_PASS}/24 to pass.</span>`;
      actions = `<button class="btn primary" data-start="mock">New mock exam</button> <button class="btn" data-start="review">Review mistakes</button>`;
    } else if (r.kind === "daycheck") {
      const d = r.param.day;
      verdict = r.passed ? `<span class="badge good">PASSED</span> Day ${d} complete!` : `<span class="badge bad">NOT PASSED</span> You need ${Math.round(DAYCHECK_PASS * 100)}%. Re-read the key facts and try again.`;
      actions = r.passed
        ? (d < 5 ? `<a class="btn primary" href="#/day/${d + 1}">Start Day ${d + 1} →</a>` : `<a class="btn primary" href="#/practice">Start the practice phase →</a>`)
        : `<button class="btn primary" data-start="daycheck" data-day="${d}">Retry Day ${d} check</button> <a class="btn" href="#/day/${d}">Back to reading</a>`;
    } else {
      actions = `<a class="btn primary" href="#/practice">Back to practice</a> <button class="btn" data-start="${r.kind}" ${r.param && r.param.day ? `data-day="${r.param.day}" data-n="${r.param.n}"` : ""}>Go again</button>`;
    }
    return `
      <div class="card">
        <div class="small muted">${esc(KIND_LABEL[r.kind])} · ${fmtDate(r.date)} · ${fmtTime(r.seconds)}</div>
        <div class="result-big">${r.score}/${r.total}</div>
        <div style="text-align:center">${p}% &nbsp; ${verdict}</div>
        <div class="row" style="justify-content:center;margin-top:1rem">${actions}</div>
      </div>
      <div class="card"><h2>By chapter</h2>${topicBreakdown(r.byDay)}</div>
      <div class="card"><h2>Answer review</h2>${reviewList(r.results)}</div>`;
  }

  function viewMockReview(i) {
    setNav("stats");
    const m = S.mocks[i];
    if (!m) return viewNotFound();
    const results = m.ids.map((id) => ({ id, sel: (m.answers || {})[id] || [], ok: QMAP[id] ? isCorrect(QMAP[id], (m.answers || {})[id]) : false }));
    return `<div class="card"><a href="#/stats" class="small">← Back to progress</a>
      <h1>Mock exam #${i + 1}</h1><p>${fmtDate(m.date)} · <strong>${m.score}/${m.total}</strong> · ${fmtTime(m.seconds)}</p>${topicBreakdown(m.byDay)}</div>
      <div class="card"><h2>Answer review</h2>${reviewList(results)}</div>`;
  }

  function mockChart() {
    const ms = S.mocks.slice(-20);
    if (!ms.length) return `<p class="muted">Take a mock exam to see your score trend.</p>`;
    const W = 640, H = 220, P = 32, maxY = 24;
    const x = (i) => P + (ms.length === 1 ? (W - 2 * P) / 2 : (i * (W - 2 * P)) / (ms.length - 1));
    const y = (v) => H - P - (v / maxY) * (H - 2 * P);
    const pts = ms.map((m, i) => `${x(i)},${y((m.score / m.total) * 24)}`).join(" ");
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mock exam scores">
      <line x1="${P}" x2="${W - P}" y1="${y(18)}" y2="${y(18)}" stroke="#b45309" stroke-dasharray="5 4"/>
      <text x="${W - P}" y="${y(18) - 5}" text-anchor="end" font-size="11" fill="#b45309">pass 18</text>
      <line x1="${P}" x2="${W - P}" y1="${y(24)}" y2="${y(24)}" stroke="#15803d" stroke-dasharray="5 4"/>
      <text x="${W - P}" y="${y(24) - 5}" text-anchor="end" font-size="11" fill="#15803d">target 24</text>
      <line x1="${P}" x2="${P}" y1="${P / 2}" y2="${H - P}" stroke="currentColor" opacity=".3"/>
      <line x1="${P}" x2="${W - P}" y1="${H - P}" y2="${H - P}" stroke="currentColor" opacity=".3"/>
      ${[0, 6, 12, 18, 24].map((v) => `<text x="${P - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity=".6">${v}</text>`).join("")}
      <polyline points="${pts}" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
      ${ms.map((m, i) => `<circle cx="${x(i)}" cy="${y((m.score / m.total) * 24)}" r="4.5" fill="${m.score >= MOCK_PASS ? "#15803d" : "#b91c1c"}"><title>Mock ${S.mocks.length - ms.length + i + 1}: ${m.score}/${m.total}</title></circle>`).join("")}
    </svg>`;
  }

  function heatmap() {
    const cells = [];
    const d = new Date(); d.setDate(d.getDate() - 27);
    for (let i = 0; i < 28; i++) {
      const k = localDate(d), a = S.activity[k];
      const n = a ? (a.a || 0) + 3 * (a.r || 0) : 0;
      const l = n === 0 ? "" : n < 10 ? "l1" : n < 25 ? "l2" : n < 50 ? "l3" : "l4";
      cells.push(`<span class="${l}" title="${k}: ${a ? (a.a || 0) + " answers, " + (a.r || 0) + " sections read" : "no activity"}"></span>`);
      d.setDate(d.getDate() + 1);
    }
    return `<div class="heat">${cells.join("")}</div><div class="small muted" style="margin-top:.4rem">Last 4 weeks</div>`;
  }

  function viewStats() {
    setNav("stats");
    const b = bankStats(), r = readiness();
    const passes = S.mocks.filter((m) => m.score >= MOCK_PASS).length;
    const perfect = S.mocks.filter((m) => m.score === m.total).length;
    const studyDays = Object.keys(S.activity).length;
    const weak = QS.filter((q) => qStat(q.id).wrong > 0)
      .sort((a, c) => qStat(c.id).wrong - qStat(a.id).wrong || qStat(a.id).box - qStat(c.id).box).slice(0, 10);
    return `
      <h1>Progress</h1>
      <div class="card"><div class="row spread"><h2>Exam readiness</h2><strong>${r.score}%</strong></div>${bar(r.score, r.ready ? "good" : "")}
        <ul class="check" style="margin-top:.6rem">${r.checks.map((c) => `<li class="${c.done ? "done" : ""}">${esc(c.label)} <span class="small muted">– ${esc(c.detail)}</span></li>`).join("")}</ul></div>
      <div class="grid grid-4">
        <div class="card stat"><div class="num">${b.answered}</div><div class="lbl">Answers given</div></div>
        <div class="card stat"><div class="num">${b.answered ? pct(b.correct, b.answered) + "%" : "–"}</div><div class="lbl">Overall accuracy</div></div>
        <div class="card stat"><div class="num">${b.mastered}/${b.total}</div><div class="lbl">Questions mastered</div></div>
        <div class="card stat"><div class="num">${S.mocks.length}</div><div class="lbl">Mocks (${passes} pass, ${perfect} perfect)</div></div>
        <div class="card stat"><div class="num">${streak()}🔥</div><div class="lbl">Current streak</div></div>
        <div class="card stat"><div class="num">${studyDays}</div><div class="lbl">Days studied</div></div>
        <div class="card stat"><div class="num">${Object.keys(S.reading).length}</div><div class="lbl">Sections read</div></div>
        <div class="card stat"><div class="num">${daysComplete()}/5</div><div class="lbl">Reading days complete</div></div>
      </div>
      <div class="card"><h2>Mock exam scores</h2>${mockChart()}</div>
      <div class="grid grid-2">
        <div class="card"><h2>Mastery by chapter</h2><div class="bars">${DAYS.map((d) => { const t = bankStats(d.day); return `<div class="bar"><span>${esc(TOPICS[d.day])}</span>${bar(pct(t.mastered, t.total), "good")}<span>${pct(t.mastered, t.total)}%</span></div>`; }).join("")}</div></div>
        <div class="card"><h2>Accuracy by chapter</h2><div class="bars">${DAYS.map((d) => { const t = bankStats(d.day); return `<div class="bar"><span>${esc(TOPICS[d.day])}</span>${bar(pct(t.correct, t.answered))}<span>${t.answered ? pct(t.correct, t.answered) + "%" : "–"}</span></div>`; }).join("")}</div></div>
      </div>
      <div class="grid grid-2">
        <div class="card"><h2>Study activity</h2>${heatmap()}</div>
        <div class="card"><h2>Reading course</h2>${DAYS.map((d) => { const dc = S.dayCheck[d.day]; return `<div class="row spread small" style="padding:.25rem 0"><span>Day ${d.day}: ${esc(d.title)}</span><span>${sectionsRead(d.day)}/${d.sections.length} read · ${dc ? (dc.passed ? "✓ " : "") + dc.best + "%" : "–"}</span></div>`; }).join("")}</div>
      </div>
      <div class="card"><h2>Mock exam history</h2>
        ${S.mocks.length ? `<table class="mini"><tr><th>#</th><th>Date</th><th>Score</th><th>Time</th><th>Result</th><th></th></tr>
          ${S.mocks.map((m, i) => `<tr><td>${i + 1}</td><td>${fmtDate(m.date)}</td><td>${m.score}/${m.total}</td><td>${fmtTime(m.seconds)}</td>
            <td>${m.score === m.total ? '<span class="badge good">Perfect</span>' : m.score >= MOCK_PASS ? '<span class="badge good">Pass</span>' : '<span class="badge bad">Fail</span>'}</td>
            <td><a href="#/mock/${i}">Review</a></td></tr>`).reverse().join("")}</table>` : `<p class="muted">No mock exams yet.</p>`}
      </div>
      <div class="card"><h2>Most-missed questions</h2>
        ${weak.length ? weak.map((q) => `<div class="review-item ko"><strong>${esc(q.q)}</strong><div>Answer: <strong>${esc(q.answer.map((x) => q.options[x]).join(" + "))}</strong></div><div class="small muted">Wrong ${qStat(q.id).wrong}× · ${isMastered(q.id) ? "now mastered" : "not yet mastered"}</div></div>`).join("") : `<p class="muted">Nothing missed yet – great!</p>`}
      </div>`;
  }

  function viewRevise() {
    setNav("revise");
    return `<h1>Quick revision</h1>
      <p class="muted">Every key fact from the 5-day course on one page. Read it the night before and the morning of your test. <button class="btn small" onclick="window.print()">Print</button></p>
      ${DAYS.map((d) => `<div class="card"><h2>Day ${d.day}: ${esc(d.title)}</h2>
        ${d.sections.map((s) => `<h4>${esc(s.title)}</h4><ul>${s.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`).join("")}</div>`).join("")}`;
  }

  function viewSettings() {
    setNav("settings");
    return `<h1>Settings</h1>
      <div class="card"><h2>Profile</h2>
        <form id="profile">
          <label class="field">Name <input type="text" name="name" value="${esc(S.profile.name)}"></label>
          <label class="field">Exam date <input type="date" name="examDate" value="${esc(S.profile.examDate)}"></label>
          <button class="btn primary">Save profile</button>
        </form></div>
      <div class="card"><h2>Course access</h2>
        <label class="row"><input type="checkbox" id="unlockAll" ${S.settings.unlockAll ? "checked" : ""}> Unlock all days and the practice phase now</label>
        <p class="small muted">The course is designed to be followed in order. Only use this if you have already studied the handbook.</p></div>
      <div class="card"><h2>Your data</h2>
        <p class="small muted">Progress is stored in this browser. Export a backup to move it to another device.</p>
        <div class="row">
          <button class="btn" id="export">⬇ Export progress</button>
          <label class="btn">⬆ Import progress <input type="file" id="import" accept="application/json" hidden></label>
          <button class="btn danger" id="reset">Reset all progress</button>
        </div></div>
      <div class="card"><h2>About</h2>
        <p class="small">${QS.length} questions across ${DAYS.length} chapters · ${DAYS.reduce((t, d) => t + d.sections.length, 0)} reading sections.</p>
        <p class="small muted">The official test is based on the handbook <em>Life in the United Kingdom: A Guide for New Residents</em> (3rd edition). This trainer follows its chapters; reading the official handbook alongside it is recommended. No course can guarantee a result – but consistently scoring 24/24 on varied mock exams is the strongest predictor of passing with a top score.</p></div>`;
  }

  function viewNotFound() { return `<div class="card"><h2>Page not found</h2><a class="btn primary" href="#/">Home</a></div>`; }

  /* ---------------- router ---------------- */
  function route() {
    clearInterval(timerHandle);
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    let html;
    switch (parts[0]) {
      case "": html = viewHome(); break;
      case "day": html = viewDay(+parts[1]); break;
      case "practice": html = viewPractice(); break;
      case "quiz": html = viewQuiz(); break;
      case "results": html = viewResults(); break;
      case "mock": html = viewMockReview(+parts[1]); break;
      case "stats": html = viewStats(); break;
      case "revise": html = viewRevise(); break;
      case "settings": html = viewSettings(); break;
      default: html = viewNotFound();
    }
    app.innerHTML = html;
    if (parts[0] === "quiz" && S.active && S.active.mode === "exam") startTimer();
  }
  function rerender(keepScroll) {
    const y = window.scrollY; route(); if (keepScroll) window.scrollTo(0, y);
  }
  function startTimer() {
    const tick = () => {
      const s = S.active; if (!s || !s.deadline) return;
      const left = Math.round((s.deadline - Date.now()) / 1000);
      const el = document.getElementById("timer");
      if (el) { el.textContent = "⏱ " + fmtTime(Math.max(0, left)); el.classList.toggle("low", left < 300); }
      if (left <= 0) { clearInterval(timerHandle); alert("Time is up! Your exam will now be submitted."); finishSession(); }
    };
    tick(); timerHandle = setInterval(tick, 1000);
  }

  /* ---------------- interaction ---------------- */
  function selectOption(oi) {
    const s = S.active; if (!s) return;
    const q = QMAP[s.ids[s.idx]];
    if (s.mode === "practice" && s.checked[q.id]) return;
    let sel = (s.answers[q.id] || []).slice();
    if (q.answer.length === 1) sel = [oi];
    else if (sel.includes(oi)) sel = sel.filter((x) => x !== oi);
    else { sel.push(oi); if (sel.length > q.answer.length) sel.shift(); }
    s.answers[q.id] = sel; save(); rerender(true);
  }
  function act(a) {
    const s = S.active; if (!s) return;
    const q = QMAP[s.ids[s.idx]];
    if (a === "check") {
      const sel = s.answers[q.id] || [];
      if (sel.length !== q.answer.length || s.checked[q.id]) return;
      s.checked[q.id] = true; recordAnswer(q.id, isCorrect(q, sel)); save(); rerender(true);
    } else if (a === "next") {
      if (s.idx < s.ids.length - 1) { s.idx++; save(); rerender(); window.scrollTo(0, 0); }
    } else if (a === "prev") {
      if (s.idx > 0) { s.idx--; save(); rerender(); }
    } else if (a === "flag") {
      s.flagged[q.id] = !s.flagged[q.id]; save(); rerender(true);
    } else if (a === "finish") {
      finishSession();
    } else if (a === "submit") {
      const un = s.ids.filter((id) => !(s.answers[id] || []).length).length;
      const fl = Object.values(s.flagged).filter(Boolean).length;
      const msg = (un ? un + " question(s) unanswered. " : "") + (fl ? fl + " flagged. " : "") + "Submit your exam now?";
      if (confirm(msg)) finishSession();
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-opt],[data-act],[data-goto],[data-start],[data-read],[data-jump]");
    if (!t) return;
    if (t.dataset.opt !== undefined) return selectOption(+t.dataset.opt);
    if (t.dataset.goto !== undefined) { S.active.idx = +t.dataset.goto; save(); return rerender(); }
    if (t.dataset.act === "leave") return; // normal link
    if (t.dataset.act) return act(t.dataset.act);
    if (t.dataset.start) {
      const p = {};
      if (t.dataset.day) p.day = +t.dataset.day;
      if (t.dataset.n) p.n = t.dataset.n === "all" ? "all" : +t.dataset.n;
      return startSession(t.dataset.start, p);
    }
    if (t.dataset.read) {
      const id = t.dataset.read;
      if (S.reading[id]) delete S.reading[id]; else { S.reading[id] = Date.now(); logActivity("r"); }
      save(); return rerender(true);
    }
    if (t.dataset.jump) { e.preventDefault(); const el = document.getElementById(t.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth" }); }
  });

  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (f.id === "onb" || f.id === "profile") {
      e.preventDefault();
      const fd = new FormData(f);
      S.profile.name = (fd.get("name") || "").toString().trim();
      S.profile.examDate = (fd.get("examDate") || "").toString();
      save(); if (f.id === "onb") rerender(); else alert("Profile saved.");
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "unlockAll") { S.settings.unlockAll = e.target.checked; save(); }
    if (e.target.id === "import") {
      const file = e.target.files[0]; if (!file) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result);
          if (!data || data.version !== 1) throw new Error("bad");
          localStorage.setItem(STORE_KEY, JSON.stringify(data)); S = load(); alert("Progress imported."); location.hash = "#/";
          rerender();
        } catch (err) { alert("That file is not a valid progress backup."); }
      };
      rd.readAsText(file);
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.id === "export") {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "life-in-uk-progress-" + localDate() + ".json"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
    if (e.target.id === "reset" && confirm("This deletes ALL your progress, including mock exam history. Continue?")) {
      S = defaultState(); save(); location.hash = "#/"; rerender();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!location.hash.startsWith("#/quiz") || !S.active) return;
    if (e.target.matches("input, textarea, select")) return;
    const s = S.active, q = QMAP[s.ids[s.idx]];
    const k = e.key;
    if (/^[1-5]$/.test(k)) {
      const pos = +k - 1, order = s.orders[q.id];
      if (pos < order.length) { e.preventDefault(); selectOption(order[pos]); }
    } else if (k === "Enter") {
      e.preventDefault();
      if (s.mode === "practice") act(s.checked[q.id] ? (s.idx < s.ids.length - 1 ? "next" : "finish") : "check");
      else act(s.idx < s.ids.length - 1 ? "next" : "submit");
    } else if (s.mode === "exam" && k === "ArrowRight") act("next");
    else if (s.mode === "exam" && k === "ArrowLeft") act("prev");
    else if (s.mode === "exam" && (k === "f" || k === "F")) act("flag");
  });

  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
  route();

  // exposed for tests/debugging
  window.LIUK_APP = { state: () => S, readiness, buildMock, isCorrect };
})();
