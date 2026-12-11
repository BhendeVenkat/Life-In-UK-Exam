# Life in the UK – 5-Day Course & Exam Trainer

A React web app to prepare for the **Life in the UK test** (24 questions, 45 minutes, pass mark 18/24).
Built with React + Vite on Node.js. No backend – progress is saved in the browser (localStorage), so it works offline once loaded and on any phone.

## Course structure

| Phase | What you do | Unlocks when |
|---|---|---|
| **Day 1** | Values & principles, the test, the four nations, symbols, landmarks | – |
| **Day 2** | History I: Stone Age → Glorious Revolution (1688) | Day 1 complete |
| **Day 3** | History II: Act of Union (1707) → present | Day 2 complete |
| **Day 4** | Modern society: religion, festivals, sport, arts, food, leisure | Day 3 complete |
| **Day 5** | Government, law, courts, rights, tax, driving, your role | Day 4 complete |
| **Day 6+** | Question bank, mock exams, mistake review | Day 5 complete |

A day is **complete** when every section is marked read **and** the 12-question end-of-day check is passed (≥ 80%).

## Practice phase
- **Mock exam** – 24 questions, 45-minute timer, no feedback until submit, flag & jump between questions, resumes after a page reload. Questions are spread across chapters in proportion to the bank and weighted towards your weak spots.
- **Review mistakes** – spaced repetition (Leitner boxes): a question is *mastered* after 3 correct answers in a row; a wrong answer resets it.
- **New questions**, **Quick 10**, and **practice by chapter** (10 / 20 / all).
- Question types match the real test: single answer, choose TWO, true/false, "which statement is correct".

## Tracking
Dashboard and Progress pages show: reading progress, day-check scores, mastery and accuracy per chapter, mock score trend chart, mock history with full answer review, most-missed questions, a 4-week activity heatmap and a study streak.

**Exam readiness** is reached when all four targets are met:
1. All 5 reading days complete
2. Every question answered at least once
3. 95% of the bank mastered
4. **24/24 on the last 3 mock exams**

## Learn & memorise
- **Memory tips on every reading day** – mnemonics for the hardest facts (e.g. Henry VIII's wives: *"Divorced, beheaded, died; divorced, beheaded, survived"*; the five Giant Evils: *"Wise Doctors Ignore Silly Ideas"*).
- **Learn page** – 9 study techniques (active recall, spaced repetition, memory palace, chunking, interleaving…), a study plan, exam-day technique, every mnemonic and a colour-coded history timeline.
- **Flashcards** – flip cards by chapter or "only not-mastered"; *Knew it / Didn't know* feeds the same spaced-repetition stats.
- **Revision sheet** – every key fact on one printable page.

## Run it locally
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # content validation + logic unit tests
npm run build      # production build in dist/
```

## Deploy to GitHub Pages
`.github/workflows/deploy.yml` tests, builds and publishes `dist/` on every push.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**
(Pages on a private repository needs a paid GitHub plan; on the free plan make the repository public first).
The site is then at `https://<user>.github.io/Life-In-UK-Exam/`.

Settings let you set an exam date (countdown), export/import progress as JSON, unlock everything, or reset.

## Project layout
- `src/data/content.js` – 5 days / 36 reading sections with key facts
- `src/data/questions.js` – 704 questions with explanations (append-only: IDs are positional)
- `src/data/techniques.js` – study techniques, per-day mnemonics, history timeline
- `src/logic.js` – pure course logic (unlocking, spaced repetition, mock selection, scoring, readiness)
- `src/store.js` – localStorage-backed store and hash router
- `src/pages/*` – Home, Day, Practice, Quiz, Results, Stats, Learn, Flashcards, Settings/Revise
- `tests/` – data validation and `node:test` unit tests

Notes and questions follow the chapters of the official handbook *Life in the United Kingdom: A Guide for New Residents* (3rd edition); reading the handbook alongside is recommended. No course can guarantee a result.
