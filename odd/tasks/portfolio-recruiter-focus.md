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

- [ ] R1 — Hero oriented to QA Manual & QA Automation (headline, facts, CTA to reports, SEO title/description). Route: delegated (writer trigger: multi-file).
- [ ] R2 — Report screenshots in project cards (capture from live report URLs, optimized, linked). Route: delegated.
- [ ] R4 — "Cómo pruebo" process section between Proyectos and Experiencia, with nav entry. Route: delegated.

## Acceptance criteria

- `npm run check` 0 errors, `npm run build` complete, `npm run test:e2e` all pass with new expectations for each task.
- Desktop 1366 and mobile 375 screenshots reviewed (dark and light).

## Delivery

Strategy: ask-on-risk. Forecast ~350 authored lines plus 3 binary images. Push / PR / merge are user decisions. After merge, deploy needs `gh workflow run ci.yml --ref main` (push does not trigger CI).

## Progress / evidence

- 2026-12-07 Branch `feat/recruiter-focus` created from `main` (aef42d1).

## Next step

R1, R2, R4 via one delegated writer.
