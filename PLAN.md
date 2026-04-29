# Cold Calling Game Plan

## Vision

Cold Calling Game is a personal sales RPG for reaching 50 signed website clients at $200 each. It separates effort from outcomes:

- XP rewards cold calling skill-building and daily work.
- Client stars reward signed clients.
- Calling streaks reward consistency Monday through Friday.

The core loop is: call prospects, book interested people, build mockups, follow up, present, close clients, and watch both XP and client stars grow.

## V1

V1 is a simple functional app, not the final pixel-art game UI. It uses Next.js App Router, TypeScript, Postgres, Prisma, credentials auth, and Vercel-friendly deployment.

Game actions:

| Action | XP | Extra Effect |
|---|---:|---|
| Cold call made | 1 | Counts toward calling streak |
| Discovery/presentation call booked | 5 | Adds to booked meeting count |
| Website mockup built | 5 | Adds to mockup count |
| Successful follow-up / prospect responded | 2 | Adds to follow-up count |
| Mockup presented / sales call attended | 10 | Adds to presentation count |
| Client signed | 100 | Adds 1 client star |

XP levels are fixed for V1:

```ts
[
  { level: 1, requiredXp: 0 },
  { level: 2, requiredXp: 100 },
  { level: 3, requiredXp: 250 },
  { level: 4, requiredXp: 450 },
  { level: 5, requiredXp: 700 },
  { level: 6, requiredXp: 1000 },
  { level: 7, requiredXp: 1350 },
  { level: 8, requiredXp: 1750 },
  { level: 9, requiredXp: 2200 },
  { level: 10, requiredXp: 2700 },
]
```

Client milestones:

- 10 clients: bronze medal
- 25 clients: silver medal
- 50 clients: golden cup

V1 includes login, real/test seed users, quick action buttons, XP/client progress bars, a month calendar, selected-day count editing, today summary, recent activity, and weekday-only calling streaks.

## V2

V2 turns the working tracker into a stronger 8-bit quest experience while preserving the V1 data model.

Planned upgrades:

- Pixel-art inspired UI.
- Chunky RPG progress bars.
- Quest journal styling for activity history.
- Stronger milestone celebrations.
- Optional avatar or character level-up treatment.
- Level names or titles.
- Momentum status based on today’s XP.
- Better reward/unlock screen.

## Later Ideas

Possible V3+ features include multi-user signup, leaderboard, prospect CRM pipeline, call scripts, objection notes, funnel analytics, weekly/monthly reports, streak bonuses, and export.
