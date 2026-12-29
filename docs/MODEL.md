# Gregorian arithmetic model

Bounded year integer1600–2399, month integer1–12, day integer1–month length. Leap rule y divisible4 and not divisible100 unless divisible400. February28/29, April June September November30, other months31. The ordinal day is the sum of preceding month lengths plus day. With a=y−1, the count of preceding days is 365a+floor(a/4)−floor(a/100)+floor(a/400). Add ordinal day and mod7; Sunday index0, Monday1 through Saturday6. This is mathematical proleptic Gregorian arithmetic. No use of Date or timezone in production.

Month grid is 42 positions, 7 columns Sunday first, preceding blanks determined by weekday of day1; days placed consecutively, then trailing blanks. Selected day derives from the applied snapshot. The 400-year cycle starts at floor(year/400)×400, contains exactly 400 years and selected offset year−start. Leap cells determined by rule, 97 in each full cycle. Total146097 days, divisible7. The cycle visualization is chronological, row-major 20 columns, not a timeline of physical events.

Native year/month changes clamp the draft day to the new valid range when year/month and day are integers. Invalid typed day, incomplete year or out-of-range values block Apply without altering applied state. History records distinct valid applied snapshots capped32; Undo restores the previous snapshot and draft, Reset clears. No data retained.
