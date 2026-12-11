# Life in the UK – 5-Day Course & Exam Trainer

A self-contained web app to prepare for the **Life in the UK test** (24 questions, 45 minutes, pass mark 18/24).
No build step, no server, no dependencies – progress is saved in the browser (localStorage).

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

## Run it
Open `index.html` in a browser – that's it. Or serve the folder (e.g. `python3 -m http.server`) or enable GitHub Pages on the repository.

Settings let you set an exam date (countdown), export/import progress as JSON, unlock everything, or reset.

## Content
- `js/content.js` – 5 days / 36 reading sections with key facts
- `js/questions.js` – 504 questions with explanations (append-only: IDs are positional)
- `tests/validate.js` – checks the bank's integrity (`node tests/validate.js`)

Notes and questions follow the chapters of the official handbook *Life in the United Kingdom: A Guide for New Residents* (3rd edition); reading the handbook alongside is recommended. No course can guarantee a result.
