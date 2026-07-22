# Day600 — Project Reference

This is the native (Expo/React Native) rebuild of Day600, a tracker for Apple Watch
Fitness Competitions. A working web prototype already exists at
https://github.com/nickbeck/day600 (live: https://nickbeck.github.io/day600/) —
treat that repo as the source of truth for exact logic and visual design; this
file summarizes it so you don't have to re-derive it from scratch each session.

## What the app does

Apple Fitness Competitions are 7-day, 1-on-1 challenges scored on Activity ring
completion, not raw effort:

- 1 point per 1% of a ring closed (Move, Exercise, Stand), up to 200% per ring.
- Max 200 points per ring × 3 rings = 600 points per day, per person.
- Max 4,200 points per person for the 7-day week.
- Whoever has more points at the end of 7 days wins.

Day600 lets a user log both their own and their opponent's daily points (phase
one: the user enters both sides manually) and surfaces where the competition
stands: current margin, live win probability, a cumulative race chart, and
whether the result is already mathematically decided.

## Design tokens

Dark, sporty, scoreboard aesthetic. CSS variable names below map directly to
however this gets expressed in the native styling system (theme file, tokens,
etc).

```
--ink:       #0B0F14   background
--panel:     #131A21   card background
--panel-2:   #1B242D   secondary card background
--line:      #2A3540   borders/dividers
--ember:     #FF5B2E   "you" accent color (warm)
--ember-dim: #5C2A18   "you" muted/background tint
--volt:      #2EE6A6   "opponent" accent color (cool/green)
--volt-dim:  #164236   "opponent" muted/background tint
--paper:     #F2EFEA   primary text
--muted:     #6B7684   secondary/label text
--gold:      #FFD166   "clinched"/celebration accent
```

Typography: **Bebas Neue** for display/headline numbers (scores, big headline),
**Inter** for body text, **JetBrains Mono** for labels, data readouts, and
anything numeric/tabular.

Color convention used throughout: ember always means "you," volt always means
"opponent." This holds across score displays, chart lines, sparkline arrows,
and the win-probability gauge — don't reassign these per-component.

## Core scoring logic

- Daily input per person: 0–600, clamped.
- `diff = you - opp` (positive = you're ahead).
- `daysRemaining` is calendar-based: derived from the chosen start weekday vs.
  today's actual date — not from how many days have been logged.
- **Mathematically clinched**: `diff >= daysRemaining * 600` — opponent cannot
  catch up even with a perfect run. Distinct UI state, no confetti (week isn't
  over yet).
- **Won**: `daysRemaining === 0 && diff > 0`. Confetti celebration, full-screen,
  fires once on transition into this state (not on every re-render/edit).
- **Eliminated** (mirror of clinched, from the losing side): `diff < 0 &&
  abs(diff) >= daysRemaining * 600`.
- **Momentum arrows**: track the *margin* trend (you − opp), not raw score —
  compares the last two days where BOTH sides are logged. Arrows are mirrored:
  if you're gaining ground, you get ▲ and the opponent automatically gets ▼.
  A raw-score-only arrow is a known-bad design (tried it, replaced it) — do
  not reintroduce it.
- **Win probability gauge**: deterministic 100/0 only for clinched/eliminated/
  final-result states. Otherwise, a modeled estimate using a normal
  approximation: pace-based projected final score for each person, assumed
  variance of ~200 pts/day × sqrt(days remaining), converted to a probability
  via erf(). The modeled estimate is hard-clamped to 1–99% — it must never
  display literal 100%/0% unless the deterministic check above says so. This
  was a real bug in an earlier version; don't regress it.
- **Projected final score**: current total + (average pts/day so far ×
  days remaining), capped at 4,200.

## Onboarding flow (finalized copy)

Two screens, shown once on first launch only (controlled by a `hasOnboarded`
flag). Resetting a competition later does NOT re-trigger onboarding.

**Screen 1 — Welcome**
- Eyebrow: "APPLE WATCH FITNESS COMPETITIONS"
- Headline: "Day600"
- Body: "Track your 7-day ring competition against a friend — log both scores,
  see who's actually going to win, and celebrate the moment it's decided."
- Three bullets: (1) log daily points for both sides, capped at 600/day, (2)
  live win probability, cumulative race chart, momentum, (3) know the instant
  it's mathematically over — win or lose.
- CTA: "Get Started"

**Screen 2 — Set up your rivalry**
- Eyebrow: "SET UP YOUR RIVALRY"
- Headline: "Who are you up against?"
- Field: Opponent name (text, placeholder "Opponent")
- Field: Which day did it start? (weekday picker — same options/behavior as
  the in-app start-day selector)
- CTA: "Start Competition" — active once a day is picked; opponent name can
  stay blank/default.

## Phase 2 (not yet in scope, but planned)

- HealthKit integration: auto-fill the user's own daily score by reading
  `HKActivitySummary` (Move/Exercise/Stand %) instead of manual entry. This is
  the reason this project needs a custom development build rather than Expo Go.
- Push notifications for unlogged days.
- Possible: Apple Watch companion, home screen widget, Live Activity.
