/* Pure course logic: progress model, question selection, scoring and readiness.
 * Every function takes the state object explicitly so it can be unit tested in Node.
 */
import { DAYS, TOPICS } from "./data/content.js";
import { QUESTIONS } from "./data/questions.js";

export { DAYS, TOPICS, QUESTIONS };
export const QMAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

export const MASTER_BOX = 3;       // correct 3 times in a row = mastered
export const DAYCHECK_N = 12;
export const DAYCHECK_PASS = 0.8;
export const MOCK_N = 24;
export const MOCK_SECONDS = 45 * 60;
export const MOCK_PASS = 18;
export const READY_MOCKS = 3;
export const READY_MASTERY = 0.95;

export const KIND_LABEL = {
  daycheck: "Day check", topic: "Topic practice", review: "Review mistakes",
  new: "New questions", quick: "Quick 10", mock: "Mock exam",
};

export function defaultState() {
  return {
    version: 1,
    profile: { name: "", examDate: "", startedAt: Date.now() },
    reading: {}, dayCheck: {}, q: {}, mocks: [], activity: {},
    settings: { unlockAll: false }, active: null, last: null,
  };
}

/* ---------- helpers ---------- */
const z = (n) => String(n).padStart(2, "0");
export const localDate = (d = new Date()) => d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
export const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);
export const fmtTime = (sec) => Math.floor(sec / 60) + ":" + z(Math.max(0, sec % 60));
export function shuffle(a, rnd = Math.random) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- progress ---------- */
export const dayObj = (d) => DAYS.find((x) => x.day === d);
export const sectionsRead = (S, d) => dayObj(d).sections.filter((s) => S.reading[s.id]).length;
export const readingDone = (S, d) => sectionsRead(S, d) === dayObj(d).sections.length;
export const dayComplete = (S, d) => readingDone(S, d) && !!(S.dayCheck[d] && S.dayCheck[d].passed);
export const dayUnlocked = (S, d) => S.settings.unlockAll || d === 1 || dayComplete(S, d - 1);
export const practiceUnlocked = (S) => S.settings.unlockAll || dayComplete(S, 5);
export const daysComplete = (S) => DAYS.filter((d) => dayComplete(S, d.day)).length;
export const qStat = (S, id) => S.q[id] || { seen: 0, correct: 0, wrong: 0, box: 0, last: 0 };
export const isMastered = (S, id) => qStat(S, id).box >= MASTER_BOX;

export function bankStats(S, day) {
  const list = day ? QUESTIONS.filter((q) => q.day === day) : QUESTIONS;
  let seen = 0, mastered = 0, correct = 0, answered = 0;
  for (const q of list) {
    const s = qStat(S, q.id);
    if (s.seen) seen++;
    if (s.box >= MASTER_BOX) mastered++;
    correct += s.correct; answered += s.seen;
  }
  return { total: list.length, seen, mastered, correct, answered };
}

export function logActivity(S, field) {
  const k = localDate();
  const a = S.activity[k] || { a: 0, c: 0, r: 0 };
  a[field] = (a[field] || 0) + 1;
  S.activity[k] = a;
}

export function recordAnswer(S, id, ok) {
  const s = Object.assign({ seen: 0, correct: 0, wrong: 0, box: 0, last: 0 }, S.q[id]);
  s.seen++;
  if (ok) { s.correct++; s.box = Math.min(5, s.box + 1); } else { s.wrong++; s.box = 0; }
  s.last = Date.now();
  S.q[id] = s;
  logActivity(S, "a");
  if (ok) logActivity(S, "c");
}

export function streak(S) {
  let n = 0; const d = new Date();
  if (!S.activity[localDate(d)]) d.setDate(d.getDate() - 1);
  while (S.activity[localDate(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function readiness(S) {
  const b = bankStats(S);
  const last = S.mocks.slice(-READY_MOCKS);
  const perfect = last.length === READY_MOCKS && last.every((m) => m.score === m.total);
  const checks = [
    { label: "Complete all 5 reading days", done: daysComplete(S) === 5, detail: `${daysComplete(S)}/5 days` },
    { label: "Answer every question at least once", done: b.seen === b.total, detail: `${b.seen}/${b.total}` },
    { label: `Master ${Math.round(READY_MASTERY * 100)}% of the bank`, done: b.mastered >= Math.ceil(READY_MASTERY * b.total), detail: `${pct(b.mastered, b.total)}% mastered` },
    { label: `Score 24/24 on your last ${READY_MOCKS} mocks`, done: perfect, detail: last.length ? last.map((m) => m.score + "/" + m.total).join(", ") : "no mocks yet" },
  ];
  const mockAvg = last.reduce((t, m) => t + m.score / m.total, 0) / READY_MOCKS;
  const score = Math.round(20 * (daysComplete(S) / 5) + 40 * (b.mastered / b.total) + 40 * mockAvg);
  return { checks, score: Math.min(100, score), ready: checks.every((c) => c.done) };
}

/* ---------- question selection ---------- */
const WEIGHTS = [6, 4, 3, 1.5, 1, 0.6];
const weight = (S, id) => { const s = qStat(S, id); return s.seen ? WEIGHTS[s.box] : 3; };

export function weightedPick(S, ids, n, avoid) {
  let pool = ids.slice();
  if (avoid && pool.filter((i) => !avoid.has(i)).length >= n) pool = pool.filter((i) => !avoid.has(i));
  const out = [];
  while (out.length < n && pool.length) {
    const total = pool.reduce((t, id) => t + weight(S, id), 0);
    let r = Math.random() * total, k = 0;
    for (; k < pool.length - 1; k++) { r -= weight(S, pool[k]); if (r <= 0) break; }
    out.push(pool[k]); pool.splice(k, 1);
  }
  return out;
}

/* Mock: chapter quotas proportional to bank size (largest remainder), avoiding the previous mock's questions. */
export function mockQuotas() {
  const sizes = DAYS.map((d) => QUESTIONS.filter((q) => q.day === d.day).length);
  const total = sizes.reduce((a, b) => a + b, 0);
  const raw = sizes.map((s) => (s * MOCK_N) / total);
  const quota = raw.map(Math.floor);
  const rest = MOCK_N - quota.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]).slice(0, rest).forEach(([, i]) => quota[i]++);
  return quota;
}
export function buildMock(S) {
  const quota = mockQuotas();
  const prev = S.mocks[S.mocks.length - 1];
  const avoid = new Set(prev ? prev.ids : []);
  let ids = [];
  DAYS.forEach((d, i) => { ids = ids.concat(weightedPick(S, QUESTIONS.filter((q) => q.day === d.day).map((q) => q.id), quota[i], avoid)); });
  return shuffle(ids);
}

export function buildIds(S, kind, param = {}) {
  const ofDay = (d) => QUESTIONS.filter((q) => q.day === d).map((q) => q.id);
  switch (kind) {
    case "daycheck": return weightedPick(S, ofDay(param.day), DAYCHECK_N);
    case "topic": return param.n === "all" ? shuffle(ofDay(param.day)) : weightedPick(S, ofDay(param.day), param.n);
    case "review":
      return QUESTIONS.filter((q) => { const s = qStat(S, q.id); return s.seen && s.box < MASTER_BOX; })
        .sort((a, b) => qStat(S, a.id).box - qStat(S, b.id).box || qStat(S, a.id).last - qStat(S, b.id).last)
        .slice(0, 20).map((q) => q.id);
    case "new": return shuffle(QUESTIONS.filter((q) => !qStat(S, q.id).seen).map((q) => q.id)).slice(0, 20);
    case "quick": return weightedPick(S, QUESTIONS.map((q) => q.id), 10);
    case "mock": return buildMock(S);
    default: return [];
  }
}

export const isCorrect = (q, sel) => !!sel && sel.length === q.answer.length && q.answer.every((a) => sel.includes(a));

/* ---------- sessions ---------- */
export function newSession(S, kind, param = {}) {
  const ids = buildIds(S, kind, param);
  if (!ids.length) return null;
  const orders = {};
  ids.forEach((id) => {
    const q = QMAP[id];
    orders[id] = q.type === "tf" ? [0, 1] : shuffle(q.options.map((_, i) => i));
  });
  return {
    kind, param, mode: kind === "mock" ? "exam" : "practice",
    ids, orders, idx: 0, answers: {}, checked: {}, flagged: {},
    startedAt: Date.now(), deadline: kind === "mock" ? Date.now() + MOCK_SECONDS * 1000 : null,
  };
}

/* Toggle an option. Single-answer: replace; choose-two: keep at most two. */
export function toggleAnswer(q, sel, oi) {
  sel = (sel || []).slice();
  if (q.answer.length === 1) return [oi];
  if (sel.includes(oi)) return sel.filter((x) => x !== oi);
  sel.push(oi);
  if (sel.length > q.answer.length) sel.shift();
  return sel;
}

/* Grades the active session, updates stats and returns the result. Mutates S. */
export function finishSession(S) {
  const s = S.active;
  if (!s) return null;
  const results = s.ids.map((id) => ({ id, sel: s.answers[id] || [], ok: isCorrect(QMAP[id], s.answers[id]) }));
  if (s.mode === "exam") results.forEach((r) => recordAnswer(S, r.id, r.ok)); // practice answers are recorded on "Check"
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
    dc.attempts++;
    dc.best = Math.max(dc.best, pct(score, res.total));
    res.passed = score / res.total >= DAYCHECK_PASS;
    if (res.passed) dc.passed = true;
    S.dayCheck[d] = dc;
  }
  S.last = res;
  S.active = null;
  return res;
}
