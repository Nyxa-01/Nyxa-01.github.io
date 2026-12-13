# Verification report: Luxcordia site v1 (local build)

Date: 2026-12-13. Source of truth: LUXCORDIA_BRAIN v1.4. Passes used: 2 of 3.
State: **draft, local only.** Nothing committed, pushed or published.

## A. Lore integrity

| Check | Result |
|---|---|
| Every page line tagged and traced to an S-ID or labelled marketing copy | PASS (SOURCE-MAP.md) |
| Lore only from CANON in files 01 to 06 | PASS |
| Nothing from files 08 to 11, Pharos, OQ-01 to OQ-17, G-01 to G-04 | PASS (grep: 0 hits on pages) |
| NOX-FLUX-001: no doorway, corridor, tunnel or dawn as a destination | PASS. Three hits are canon negations ("not a doorway", "not the corridor") |
| Exact forms: Elyon (no accent), Luxccordion, Luxcordia | PASS |
| Fixed French refrain identical on both pages | PASS |
| Ranks shown as art, never as authority | PASS |
| Catalogue "held at 666 symbolic works", no "final" | PASS |

## B. Quality

| Check | Result |
|---|---|
| html-validate (recommended), both pages | PASS, 0 errors (pass 2, after doctype and FR title fixes) |
| axe-core (WCAG 2.0 to 2.2 A/AA, best practice), both pages | PASS, 0 violations, 31 passes each |
| Colour contrast (WCAG formula) | PASS: body text 13.6 to 15.3:1, muted 7.8:1 min, links 7.7:1 min |
| Reduced motion and pause button (WCAG 2.2.2) | PASS by code review |
| Internal anchors | PASS, all resolve |
| Page weight (both HTML + CSS + JS) | PASS: 33.8 KB total, no images, no web fonts |
| Third-party requests on load | PASS: none |

## C. Ethics

| Check | Result |
|---|---|
| "AI-generated, human-directed" on every media reference | PASS (hero, both song cards, footer) |
| Dark patterns (false scarcity, guilt, forced continuity) | PASS: none |
| Tracking, cookies, storage | PASS: none |
| Personal names, emails, private handles | PASS. Only public names are Nyxa Lux and Elyon; only handle is the approved Suno URL. Private names removed from SOURCE-MAP.md in pass 2 |
| Adult-only (21+) content | PASS: none |

## Limits (not verified here)

- Lighthouse not run: no Chrome in this environment.
- No manual keyboard or screen-reader pass: needs a human device.
- External links not reachable from here: Suno and nyxa-01.github.io are blocked by this environment's network; the GitHub repo links will 404 until the repo exists.
- LICENSE-CONTENT (CC BY-SA 4.0) is the SPDX copy, not byte-checked against creativecommons.org (blocked here). LICENSE (Apache-2.0) matches the official text.
- French copy is my translation; a native read is advised.
- Song cards link to the artist page; song-specific Suno links not found.
- Copy decks are inside SOURCE-MAP.md instead of separate copy-en.md and copy-fr.md files.
- Licence draft is not legal advice.
