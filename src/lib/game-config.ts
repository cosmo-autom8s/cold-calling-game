export const ACTIONS = [
  {
    type: "COLD_CALL",
    label: "Cold Call",
    buttonLabel: "📞 Cold Call +1",
    xp: 1,
    calendarLabel: "Calls",
    countsForClients: false,
  },
  {
    type: "BOOKED_CALL",
    label: "Booked Call",
    buttonLabel: "📅 Booked Call +5",
    xp: 5,
    calendarLabel: "Booked",
    countsForClients: false,
  },
  {
    type: "BUILT_MOCKUP",
    label: "Built Mockup",
    buttonLabel: "🛠️ Built Mockup +5",
    xp: 5,
    calendarLabel: "Mockups",
    countsForClients: false,
  },
  {
    type: "FOLLOW_UP_RESPONDED",
    label: "Follow-up Responded",
    buttonLabel: "💬 Follow-up Responded +2",
    xp: 2,
    calendarLabel: "Follow-ups",
    countsForClients: false,
  },
  {
    type: "PRESENTED_MOCKUP",
    label: "Presented Mockup",
    buttonLabel: "🎤 Presented Mockup +10",
    xp: 10,
    calendarLabel: "Presented",
    countsForClients: false,
  },
  {
    type: "SIGNED_CLIENT",
    label: "Signed Client",
    buttonLabel: "⭐ Signed Client +100",
    xp: 100,
    calendarLabel: "Clients",
    countsForClients: true,
  },
] as const;

export type ActionType = (typeof ACTIONS)[number]["type"];

export const ACTION_BY_TYPE = Object.fromEntries(
  ACTIONS.map((action) => [action.type, action]),
) as Record<ActionType, (typeof ACTIONS)[number]>;

export const XP_LEVELS = [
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
] as const;

export const CLIENT_GOAL = 50;
