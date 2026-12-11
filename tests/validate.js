#!/usr/bin/env node
/* Validates course content and the question bank. Run: node tests/validate.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["js/content.js", "js/questions.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
}
const DAYS = ctx.window.LIUK_DAYS;
const QS = ctx.window.LIUK_QUESTIONS;
const TOPICS = ctx.window.LIUK_TOPICS;

const errors = [];
const err = (m) => errors.push(m);

// Days
if (!Array.isArray(DAYS) || DAYS.length !== 5) err("Expected 5 reading days");
const sectionIds = new Set();
DAYS.forEach((d, i) => {
  if (d.day !== i + 1) err(`Day index mismatch at ${i}`);
  if (!TOPICS[d.day]) err(`Missing topic name for day ${d.day}`);
  if (!d.sections.length) err(`Day ${d.day} has no sections`);
  d.sections.forEach((s) => {
    if (sectionIds.has(s.id)) err(`Duplicate section id ${s.id}`);
    sectionIds.add(s.id);
    if (!s.title || !s.body || !s.facts || !s.facts.length) err(`Section ${s.id} incomplete`);
  });
});

// Questions
const ids = new Set();
const texts = new Set();
const perDay = {};
QS.forEach((q) => {
  if (ids.has(q.id)) err(`Duplicate question id ${q.id}`);
  ids.add(q.id);
  perDay[q.day] = (perDay[q.day] || 0) + 1;
  const key = q.q + "|" + q.options.slice().sort().join("|");
  if (texts.has(key)) err(`Duplicate question ${q.id}: ${q.q}`);
  texts.add(key);
  if (!q.q || !q.explain) err(`${q.id} missing text or explanation`);
  if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) err(`${q.id} has duplicate options`);
  if (q.type === "tf") {
    if (q.options.length !== 2 || q.answer.length !== 1) err(`${q.id} bad true/false shape`);
  } else if (q.type === "single") {
    if (q.options.length < 2 || q.options.length > 4) err(`${q.id} should have 2–4 options`);
    if (q.answer.length !== 1) err(`${q.id} single-answer question must have exactly 1 answer`);
  } else if (q.type === "multi") {
    if (q.options.length !== 4) err(`${q.id} choose-two question should have 4 options`);
    if (q.answer.length !== 2) err(`${q.id} choose-two question must have exactly 2 answers`);
    if (!/TWO/.test(q.q)) err(`${q.id} choose-two question should say TWO`);
  } else err(`${q.id} unknown type ${q.type}`);
  q.answer.forEach((a) => { if (a < 0 || a >= q.options.length) err(`${q.id} answer index out of range`); });
});
for (let d = 1; d <= 5; d++) {
  if ((perDay[d] || 0) < 24) err(`Day ${d} needs at least 24 questions (has ${perDay[d] || 0})`);
}

if (errors.length) {
  console.error("✗ Validation failed:\n - " + errors.join("\n - "));
  process.exit(1);
}
const types = QS.reduce((t, q) => ((t[q.type] = (t[q.type] || 0) + 1), t), {});
console.log(`✓ ${DAYS.length} days, ${sectionIds.size} sections, ${QS.length} questions`);
console.log("  per day:", JSON.stringify(perDay), " types:", JSON.stringify(types));
