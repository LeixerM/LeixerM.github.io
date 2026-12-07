# Feature: portfolio-recruiter-focus

Locator: `odd/tasks/portfolio-recruiter-focus.md` · Engram mirror: `odd/portfolio-recruiter-focus/tasks`
Branch: `feat/recruiter-focus` (from `main` aef42d1)

## Objective

Make leixerm.github.io catch the attention of recruiters hiring for QA Manual and QA Automation roles, using only facts from the CV and the existing GitHub projects.

## Decision (user, 2026-12-07)

Do points 1, 2 and 4; the short project video (point 3) is deferred to a later stage.

1. Role-oriented hero: "QA Manual & QA Automation" headline, 3 key facts, CTA to the test reports.
2. Report screenshots inside each project card, linking to the live report.
4. "Cómo pruebo" section showing the manual + automation QA process from the CV.

## Constraints

- Facts only from the CV (`Hoja de Vida Leixer_.pdf`), `src/content/*` and the live reports. No invented metrics, tools or clients.
- Neutral professional Spanish copy; code in English.
- Design tokens only; keep the existing visual identity, light/dark themes and responsive layout.
- Images optimized through `astro:assets` (no heavy files); page stays fast.

## Tasks

- [x] R1 — Hero oriented to QA Manual & QA Automation (headline, facts, CTA to reports, SEO title/description). Route: delegated (writer trigger: multi-file). Commits: bfd1ad1 (RED), 6135a03 (GREEN).
- [x] R2 — Report screenshots in project cards (capture from live report URLs, optimized, linked). Route: delegated. Commits: bb156ff (RED), adaf986 (GREEN).
- [x] R4 — "Cómo pruebo" process section between Proyectos and Experiencia, with nav entry. Route: delegated. Commits: 578a308 (RED), 1b3c1ec (GREEN), 00fb423 (copy kept to CV facts).

## Acceptance criteria

- `npm run check` 0 errors, `npm run build` complete, `npm run test:e2e` all pass with new expectations for each task.
- Desktop 1366 and mobile 375 screenshots reviewed (dark and light).

## Delivery

Strategy: ask-on-risk. Forecast ~350 authored lines plus 3 binary images. Push / PR / merge are user decisions. After merge, deploy needs `gh workflow run ci.yml --ref main` (push does not trigger CI).

## Progress / evidence

- 2026-12-07 Branch `feat/recruiter-focus` created from `main` (aef42d1).

- R1 RED: 3 failed (title, hero role/CTA, hero facts) in sections.spec + page.spec. GREEN: 18 passed.
- R2 RED: 1 failed (report screenshot test) in projects.spec. GREEN: projects + page specs 11 passed. `node scripts/capture-reports.mjs` captured 3 PNGs (~88 KB each, 1280x800); DemoBlaze captures `serenity/index.html` (index page only links to Karate/Serenity). Build emits webp at 400/800/1280 px (6–36 KB).
- R4 RED: 6 failed (nav order, nav Proceso, section order, process heading/steps). GREEN: full suite 39 passed.
- Final verification (after 00fb423): `npm run check` 0 errors/0 warnings/0 hints; `npm run build` Complete; `npm run test:e2e` 39 passed.
- Screenshots reviewed at 1366 and 375, dark and light (hero, proyectos, proceso): no horizontal overflow (0 px), readable contrast in both themes.
- Running authored lines for the branch: ~370 (plus 3 PNGs), under the 400 delivery budget: single PR.
- Open notes: Proceso and Experiencia are now adjacent plain-background sections (the alternating pattern breaks there; fixing it means touching other section organisms outside this scope). Serenity reports show fewer "tests" than the card counts (e.g. OrangeHRM report 3 vs card 6; DemoBlaze Serenity 5 vs card 23 incl. Karate) because Serenity counts scenarios; card counts were not changed.

- Parent fix 3de93d0: section backgrounds re-alternated (inicio plain, proyectos alt, proceso plain, experiencia alt, habilidades plain, educacion alt, certificaciones plain, contacto alt). `npm run check` 0 errors; `npm run test:e2e` 39 passed (parent spot check). Screenshots 1366 dark reviewed: hero, facts row, proyectos, proceso.

## Next step

User review of the branch; push / PR / merge are user decisions. Video (point 3) deferred.
