#!/usr/bin/env node
/* Validates course content, memory tips and the question bank. Run: npm test */
import { DAYS, TOPICS } from "../src/data/content.js";
import { QUESTIONS } from "../src/data/questions.js";
import { DAY_TIPS, TECHNIQUES, TIMELINE } from "../src/data/techniques.js";

const errors = [];
const err = (m) => errors.push(m);

if (DAYS.length !== 5) err("Expected 5 reading days");
const sectionIds = new Set();
DAYS.forEach((d, i) => {
  if (d.day !== i + 1) err(`Day index mismatch at ${i}`);
  if (!TOPICS[d.day]) err(`Missing topic name for day ${d.day}`);
  if (!DAY_TIPS[d.day] || DAY_TIPS[d.day].length < 5) err(`Day ${d.day} needs at least 5 memory tips`);
  d.sections.forEach((s) => {
    if (sectionIds.has(s.id)) err(`Duplicate section id ${s.id}`);
    sectionIds.add(s.id);
    if (!s.title || !s.body || !s.facts?.length) err(`Section ${s.id} incomplete`);
  });
});
if (TECHNIQUES.length < 5) err("Need at least 5 techniques");
if (TIMELINE.some(([w, t]) => !w || !t)) err("Timeline entry incomplete");

const ids = new Set(), texts = new Set(), perDay = {};
for (const q of QUESTIONS) {
  if (ids.has(q.id)) err(`Duplicate question id ${q.id}`);
  ids.add(q.id);
  perDay[q.day] = (perDay[q.day] || 0) + 1;
  const key = q.q + "|" + q.options.slice().sort().join("|");
  if (texts.has(key)) err(`Duplicate question ${q.id}: ${q.q}`);
  texts.add(key);
  if (!q.q || !q.explain) err(`${q.id} missing text or explanation`);
  if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) err(`${q.id} has duplicate options`);
  if (q.type === "tf") { if (q.options.length !== 2 || q.answer.length !== 1) err(`${q.id} bad true/false shape`); }
  else if (q.type === "single") {
    if (q.options.length < 2 || q.options.length > 4) err(`${q.id} should have 2–4 options`);
    if (q.answer.length !== 1) err(`${q.id} must have exactly 1 answer`);
  } else if (q.type === "multi") {
    if (q.options.length !== 4 || q.answer.length !== 2) err(`${q.id} choose-two needs 4 options / 2 answers`);
    if (!/TWO/.test(q.q)) err(`${q.id} choose-two question should say TWO`);
  } else err(`${q.id} unknown type ${q.type}`);
  q.answer.forEach((a) => { if (a < 0 || a >= q.options.length) err(`${q.id} answer index out of range`); });
}
for (let d = 1; d <= 5; d++) if ((perDay[d] || 0) < 24) err(`Day ${d} needs at least 24 questions`);

if (errors.length) { console.error("✗ Validation failed:\n - " + errors.join("\n - ")); process.exit(1); }
console.log(`✓ ${DAYS.length} days, ${sectionIds.size} sections, ${QUESTIONS.length} questions, ${TIMELINE.length} timeline events`);
