import test from "node:test";
import assert from "node:assert/strict";
import {
  QUESTIONS, QMAP, DAYS, MOCK_N, defaultState, mockQuotas, buildIds, newSession, finishSession,
  isCorrect, toggleAnswer, recordAnswer, readiness, dayUnlocked, practiceUnlocked, MASTER_BOX,
} from "../src/logic.js";

const answerAll = (S, correct) => {
  const s = S.active;
  s.ids.forEach((id) => {
    const q = QMAP[id];
    s.answers[id] = correct ? q.answer.slice() : q.options.map((_, i) => i).filter((i) => !q.answer.includes(i)).slice(0, q.answer.length);
  });
};

test("mock quotas sum to 24 and cover every chapter", () => {
  const q = mockQuotas();
  assert.equal(q.reduce((a, b) => a + b, 0), MOCK_N);
  q.forEach((n) => assert.ok(n >= 1));
});

test("mock has 24 unique questions and avoids the previous mock when possible", () => {
  const S = defaultState();
  const a = buildIds(S, "mock");
  assert.equal(new Set(a).size, MOCK_N);
  S.mocks.push({ ids: a, score: 0, total: 24 });
  const b = buildIds(S, "mock");
  assert.equal(b.filter((id) => a.includes(id)).length, 0);
});

test("isCorrect requires exactly the right set", () => {
  const multi = QUESTIONS.find((q) => q.type === "multi");
  assert.ok(isCorrect(multi, [...multi.answer].reverse()));
  assert.ok(!isCorrect(multi, [multi.answer[0]]));
  assert.ok(!isCorrect(multi, undefined));
});

test("toggleAnswer keeps one choice for single and at most two for multi", () => {
  const single = QUESTIONS.find((q) => q.type === "single");
  assert.deepEqual(toggleAnswer(single, [1], 2), [2]);
  const multi = QUESTIONS.find((q) => q.type === "multi");
  assert.deepEqual(toggleAnswer(multi, [0, 1], 2), [1, 2]);
  assert.deepEqual(toggleAnswer(multi, [0, 1], 1), [0]);
});

test("spaced repetition: 3 correct in a row masters, a mistake resets", () => {
  const S = defaultState(), id = QUESTIONS[0].id;
  recordAnswer(S, id, true); recordAnswer(S, id, true);
  assert.ok(S.q[id].box < MASTER_BOX);
  recordAnswer(S, id, true);
  assert.equal(S.q[id].box, MASTER_BOX);
  recordAnswer(S, id, false);
  assert.equal(S.q[id].box, 0);
});

test("day check: fail keeps next day locked, pass unlocks it", () => {
  const S = defaultState();
  DAYS[0].sections.forEach((s) => { S.reading[s.id] = 1; });
  assert.ok(!dayUnlocked(S, 2));
  S.active = newSession(S, "daycheck", { day: 1 }); answerAll(S, false);
  assert.equal(finishSession(S).passed, false);
  assert.ok(!dayUnlocked(S, 2));
  S.active = newSession(S, "daycheck", { day: 1 }); answerAll(S, true);
  assert.equal(finishSession(S).passed, true);
  assert.ok(dayUnlocked(S, 2));
  assert.equal(S.dayCheck[1].attempts, 2);
});

test("mock exam is graded, stored and feeds readiness", () => {
  const S = defaultState();
  for (let i = 0; i < 3; i++) {
    S.active = newSession(S, "mock"); answerAll(S, true);
    const r = finishSession(S);
    assert.equal(r.score, 24);
  }
  assert.equal(S.mocks.length, 3);
  assert.ok(readiness(S).checks[3].done);
  assert.ok(!readiness(S).ready);
  assert.ok(!practiceUnlocked(S));
});
