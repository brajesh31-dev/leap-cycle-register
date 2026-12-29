# Leap Cycle Register

A mathematical perpetual-calendar study of proleptic Gregorian dates from 1600 to 2399. Compare the structure of a month, the weekday and ordinal day of a selected date, and a complete 400-year leap cycle. No current date, regional calendar history, scheduling or timezone logic is used.

![Original calendar wheel illustration](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/leap-cycle-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore the calendar
The native year, month and day inputs update a draft receipt. If the year or month changes, a formerly valid day clamps to the new month length. Typing an invalid date disables Apply and preserves the last applied calendar. Apply changes the displayed month, selected day and 400-year cycle. Undo restores the previous applied snapshot, and Reset returns to February 29, 2024. Four February presets demonstrate the century exceptions, and remain drafts until Apply. The calendar always includes 42 positions, Sunday through Saturday in six rows, leaving cells blank before or after the month.

| Specimen | Weekday | Ordinal day | Year length |
|---|---|---:|---:|
| 28 February 1900 | Wednesday | 59 | 365 |
| 29 February 2000 | Tuesday | 60 | 366 |
| 28 February 2100 | Sunday | 59 | 365 |
| 29 February 2024 | Thursday | 60 | 366 |

The 400-year grid spans 1600–1999 or 2000–2399, based on the applied year. Each of its 400 cells represents one year; orange marks leap years and an outline marks the selected year. Text receipts identify the interval, 97 leap and 303 common years, and zero-based selected offset. Within a full cycle there are 146097 days, exactly 20871 weeks, so the day-of-week structure repeats after 400 years.

## Arithmetic
A year divisible by four is leap except century years not divisible by 400. Day-of-year begins at one. The weekday formula counts all prior days from year 1: for y−1=a, calculate 365a+floor(a/4)−floor(a/100)+floor(a/400), add ordinal day, and take mod seven (Sunday zero). The production algorithm does not call Date, use time zones or depend on today's date. Node test oracle uses UTC date arithmetic independently for every valid day in the bounded range.

```mermaid
flowchart TD
 A[Native draft year/month/day] --> B{Valid bounded date?}
 B -- No --> C[Applied month preserved]
 B -- Yes --> D[Weekday and ordinal draft]
 D --> E[Apply distinct snapshot]
 E --> F[42 calendar positions]
 E --> G[400 cycle cells and receipts]
 F --> H[Undo or reset]
 G --> H
```

## Run and verification
Serve the site directory over HTTP; runtime is dependency-free. With Node24 run npm test for exhaustive 292194 valid days, month grid positioning, 400-year periodicity and boundary/clamp/history checks. Hosted browser checks actual 42 month cells and 400 cycle cells, visible receipts, clamped native inputs, keyboard/touch, responsive layouts and custom 404. Actual hosted and independent public verification is recorded below.

## Boundaries
Official US Naval Observatory leap-year and calendar definitions provide factual context; no copied imagery, prose or official affiliation. NASA Space Apps Create Your Own Challenge provides broad independent educational inspiration only, not a contest entry. Proleptic Gregorian dates apply a mathematical rule irrespective of regional historical calendar adoption. This is not a planner, holiday list, event or navigation system, or historic-date authority. No user data, storage, external runtime or audio.

See [security](SECURITY.md), [contribution](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified results · 29 December 2026

- [Pages run 52493837480](https://github.com/brajesh31-dev/leap-cycle-register/actions/runs/52493837480): all three Node test suites passed, including exhaustive 292,194 valid-date independent UTC checks and bounded history; existing Chromium browser matrix, artifact upload and deployment passed.
- [CodeQL run 52493837540](https://github.com/brajesh31-dev/leap-cycle-register/actions/runs/52493837540): JavaScript/TypeScript and Actions analyses uploaded successfully; JavaScript invocation reported 4/4 JavaScript, 2/2 workflow and 1/1 HTML files scanned. Actions invocation reported 2/2.
- Independent live desktop interaction: February 2024 shows Thursday, ordinal 60/366 and selected cell index 32; 42 actual calendar cells, 400 cycle cells and 97 actual leap markers. February 1900 produces Wednesday, 59/365 and offset 300 (1600–1999); February 2000 Tuesday, 60/366 and offset 0; February 2100 Sunday, 59/365 and offset 100. Draft remains separate until Apply; invalid day 31 disables Apply; year change clamps February 29 to 28; Undo restores prior state; Reset restores the default. No document horizontal overflow at the observed desktop viewport.
- Repository check: main only, zero open pull requests and issues; four GitHub security alert lists (Malware, Dependabot, Code scanning, Secret scanning) had zero open findings at this checkpoint. These are time-bounded observations, not an assurance of absence of all vulnerabilities.

The source and hosted proof are original educational work; no external code distribution license or registry publication is asserted.
