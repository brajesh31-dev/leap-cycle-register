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

The 400-year grid spans 1600–1999 or 2000–2399, based on the applied year. Each of its 400 cells represents one year; orange marks leap years and an outline marks the selected year. Text receipts identify the interval, 97 leap and303 common years, and zero-based selected offset. Within a full cycle there are 146097 days, exactly 20871 weeks, so the day-of-week structure repeats after 400 years.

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
Serve the site directory over HTTP; runtime is dependency-free. With Node24 run npm test for exhaustive 292194 valid days, month grid positioning, 400-year periodicity and boundary/clamp/history checks. Hosted browser checks actual 42 month cells and 400 cycle cells, visible receipts, clamped native inputs, keyboard/touch, responsive layouts and custom 404. Results are intended gates until actual hosted verification is recorded.

## Boundaries
Official US Naval Observatory leap-year and calendar definitions provide factual context; no copied imagery, prose or official affiliation. NASA Space Apps Create Your Own Challenge provides broad independent educational inspiration only, not a contest entry. Proleptic Gregorian dates apply a mathematical rule irrespective of regional historical calendar adoption. This is not a planner, holiday list, event or navigation system, or historic-date authority. No user data, storage, external runtime or audio.

See [security](SECURITY.md), [contribution](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.
