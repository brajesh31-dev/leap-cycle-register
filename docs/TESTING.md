# Testing

Node24 npm test compares every valid day 1600–2399 (292194) with independent Date.UTC oracle for weekday and day-of-year, month length and grid index, 400-year repeat and leap cycle totals, exact boundary dates, invalid/clamping and bounded history. Date.UTC is test-only. No regional history is tested.

Hosted Pages checks real static browser entrypoint at 1280,768,390,320 × reduce/no-preference: 42 cells, 400 cycle cells,97 leap, actual selected state/receipt and cycle offset, February century presets, draft isolation, Apply/Undo, year/month clamping, native keyboard, invalid day, reset, touch, strict document overflow/local cycle scroll and custom404/no errors. These are planned gates until hosted completion. CodeQL JS/TS and Actions full extractor opt-in. No claim of universal calendar coverage.
