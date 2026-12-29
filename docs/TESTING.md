# Testing

Node24 npm test compares every valid day 1600–2399 (292194) with independent Date.UTC oracle for weekday and day-of-year, month length and grid index, 400-year repeat and leap cycle totals, exact boundary dates, invalid/clamping and bounded history. Date.UTC is test-only. No regional history is tested.

Hosted Pages checks real static browser entrypoint at 1280,768,390,320 × reduce/no-preference: 42 cells, 400 cycle cells,97 leap, actual selected state/receipt and cycle offset, February century presets, draft isolation, Apply/Undo, year/month clamping, native keyboard, invalid day, reset, touch, strict document overflow/local cycle scroll and custom404/no errors. Actual hosted and independent public verification is recorded below. CodeQL JS/TS and Actions full extractor opt-in. No claim of universal calendar coverage.

## Verified results · 29 December 2026

- [Pages run 52493837480](https://github.com/brajesh31-dev/leap-cycle-register/actions/runs/52493837480): all three Node test suites passed, including exhaustive 292,194 valid-date independent UTC checks and bounded history; existing Chromium browser matrix, artifact upload and deployment passed.
- [CodeQL run 52493837540](https://github.com/brajesh31-dev/leap-cycle-register/actions/runs/52493837540): JavaScript/TypeScript and Actions analyses uploaded successfully; JavaScript invocation reported 4/4 JavaScript, 2/2 workflow and 1/1 HTML files scanned. Actions invocation reported 2/2.
- Independent live desktop interaction: February 2024 shows Thursday, ordinal 60/366 and selected cell index 32; 42 actual calendar cells, 400 cycle cells and 97 actual leap markers. February 1900 produces Wednesday, 59/365 and offset 300 (1600–1999); February 2000 Tuesday, 60/366 and offset 0; February 2100 Sunday, 59/365 and offset 100. Draft remains separate until Apply; invalid day 31 disables Apply; year change clamps February 29 to 28; Undo restores prior state; Reset restores the default. No document horizontal overflow at the observed desktop viewport.
- Repository check: main only, zero open pull requests and issues; four GitHub security alert lists (Malware, Dependabot, Code scanning, Secret scanning) had zero open findings at this checkpoint. These are time-bounded observations, not an assurance of absence of all vulnerabilities.

The source and hosted proof are original educational work; no external code distribution license or registry publication is asserted.
