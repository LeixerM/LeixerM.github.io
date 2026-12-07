# Feature: portfolio-experience-keywords

Locator: `odd/tasks/portfolio-experience-keywords.md` · Engram mirror: `odd/portfolio-experience-keywords/tasks`
Branch: `feat/experience-keywords`

## Objective

Make the `#experiencia` section of leixerm.github.io stronger for recruiters and ATS keyword scans, highlighting the best of the CV without inventing facts.

## Problem / why

The cards show only a one-sentence summary and tech tags (decision of 2026-10-04). They hide the sector, the testing types (functional, smoke, regression, integration), API/REST/SOAP and SQL evidence, which are the keywords recruiters search for.

## Decision (user, 2026-12-07)

"Compacto con keywords": each card keeps the compact layout and adds sector tags, a keyword-rich summary, exactly 3 curated key highlights from the CV, and a complete tech list. The full `highlights` list stays in content, not rendered.

## Scope

- `src/content.config.ts` experience schema: add `sectors` and `keyHighlights`.
- `src/content/experience/*.md`: sectors, keyword-rich summary, 3 key highlights, tech list.
- `src/components/molecules/ExperienceCard.astro`: render sectors and key highlights.
- `tests/e2e/sections.spec.ts`: experience expectations.

## Constraints

- Spanish neutral/professional copy; facts only from the CV (`Hoja de Vida Leixer_.pdf`) and existing content. No invented metrics, clients or tools.
- Design tokens only; keep the existing card identity and timeline.
- No changes to other sections.

## Acceptance criteria

- Each experience card shows sector tags, summary, 3 key highlights and tech tags.
- The full highlights list is still not rendered.
- `npm run check` 0 errors, `npm run build` complete, `npm run test:e2e` all pass.

## Tasks

- [x] E1 — Experience cards with sectors, keyword-rich summaries and 3 key highlights (schema, content, card, e2e). Route: delegated (writer trigger: 3+ non-trivial files).

## Delivery

Strategy: ask-on-risk. Forecast ~150 authored lines (under budget). Push / PR / merge are user decisions.

## Progress / evidence

- 2026-12-07 Branch `feat/experience-keywords` created from `main` (25fd79a).
- 2026-12-07 E1 RED `afe51eb` test(e2e): expect sector tags and key highlights in experience. `npx playwright test tests/e2e/sections.spec.ts`: 1 failed (no "Sectores" list), 12 passed.
- 2026-12-07 E1 GREEN `b7ffff9` feat(experience): add sectors and key highlights for keyword-rich cards. Schema adds `sectors` (min 1) and `keyHighlights` (length 3); content summaries/key highlights use only facts already in `highlights`; tech adds Google Suite (Manpower) and REST, SOAP (SQA). Sector tags use Tag tone `primary`; full `highlights` still not rendered.
- 2026-12-07 E1 checks: `npm run check` 0 errors, 0 warnings, 0 hints (36 files); `npm run build` Complete (1 page); `npm run test:e2e` 32 passed.
- 2026-12-07 Parent spot check: `npm run test:e2e` 32 passed. Screenshots 1366 and 375 dark reviewed: sector tags, summary, 3 bullets and tech tags render without overflow. RDD assess (main..HEAD, committed-only, untracked .atl/ and CV PDF excluded): medium (executable change ExperienceCard.astro), 174 lines, review_due=false (`under_budget`).

- 2026-12-07 User update: SONDA ended Dec 2026; tech adds Postman, SoapUI, Azure DevOps. RED 68490be: sections.spec 2 failed / 11 passed. GREEN c3301d5: `npm run check` 0 errors; `npm run test:e2e` 32 passed.

## Next step

User review of the cards; push / PR are user decisions.
