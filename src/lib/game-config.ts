export const ACTIONS = [
  {
    type: "COLD_CALL",
    label: "Cold Call",
    buttonLabel: "📞 Cold Call +5",
    xp: 5,
    calendarLabel: "Calls",
    countsForClients: false,
  },
  {
    type: "BOOKED_CALL",
    label: "Booked Call",
    buttonLabel: "📅 Booked Call +15",
    xp: 15,
    calendarLabel: "Booked",
    countsForClients: false,
  },
  {
    type: "BUILT_MOCKUP",
    label: "Built Mockup",
    buttonLabel: "🛠️ Built Mockup +3",
    xp: 3,
    calendarLabel: "Mockups",
    countsForClients: false,
  },
  {
    type: "FOLLOW_UP_RESPONDED",
    label: "Follow-up Responded",
    buttonLabel: "💬 Follow-up Responded +5",
    xp: 5,
    calendarLabel: "Follow-ups",
    countsForClients: false,
  },
  {
    type: "PRESENTED_MOCKUP",
    label: "Presented Mockup",
    buttonLabel: "🎤 Presented Mockup +25",
    xp: 25,
    calendarLabel: "Presented",
    countsForClients: false,
  },
  {
    type: "SIGNED_CLIENT",
    label: "Signed Client",
    buttonLabel: "⭐ Signed Client +200",
    xp: 200,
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
  { level: 2, requiredXp: 200 },
  { level: 3, requiredXp: 500 },
  { level: 4, requiredXp: 900 },
  { level: 5, requiredXp: 1400 },
  { level: 6, requiredXp: 2000 },
  { level: 7, requiredXp: 2700 },
  { level: 8, requiredXp: 3500 },
  { level: 9, requiredXp: 4400 },
  { level: 10, requiredXp: 5400 },
] as const;

export const CLIENT_GOAL = 50;
