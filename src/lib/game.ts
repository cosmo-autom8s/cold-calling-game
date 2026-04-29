import { ACTIONS, ACTION_BY_TYPE, ActionType, CLIENT_GOAL, XP_LEVELS } from "./game-config";

export type GameActionRecord = {
  id: string;
  type: ActionType;
  xp: number;
  actionDate: Date;
  createdAt: Date;
  note: string | null;
};

export type DayCounts = Record<ActionType, number>;

export type CalendarDay = {
  date: string;
  counts: DayCounts;
  totalXp: number;
};

export type DashboardData = {
  user: {
    displayName: string;
    username: string;
  };
  totalXp: number;
  totalClients: number;
  level: {
    current: number;
    currentRequiredXp: number;
    next: number | null;
    nextRequiredXp: number | null;
    progressPercent: number;
  };
  clientProgressPercent: number;
  callingStreak: number;
  todayKey: string;
  monthKey: string;
  calendar: CalendarDay[];
  today: CalendarDay;
  recentActions: Array<{
    id: string;
    type: ActionType;
    label: string;
    xp: number;
    date: string;
    createdAt: string;
  }>;
};

export function emptyCounts(): DayCounts {
  return Object.fromEntries(ACTIONS.map((action) => [action.type, 0])) as DayCounts;
}

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function dateKeyToDate(dateKey: string) {
  return new Date(`${dateKey}T12:00:00.000Z`);
}

export function dateToDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function getMonthKey(date = new Date()) {
  return getLocalDateKey(date).slice(0, 7);
}

export function getActionXp(type: ActionType) {
  return ACTION_BY_TYPE[type].xp;
}

export function getLevel(totalXp: number) {
  let current: (typeof XP_LEVELS)[number] = XP_LEVELS[0];

  for (const level of XP_LEVELS) {
    if (totalXp >= level.requiredXp) {
      current = level;
    }
  }

  const next = XP_LEVELS.find((level) => level.requiredXp > totalXp) ?? null;
  const progressPercent = next
    ? Math.min(
        100,
        Math.round(
          ((totalXp - current.requiredXp) / (next.requiredXp - current.requiredXp)) * 100,
        ),
      )
    : 100;

  return {
    current: current.level,
    currentRequiredXp: current.requiredXp,
    next: next?.level ?? null,
    nextRequiredXp: next?.requiredXp ?? null,
    progressPercent,
  };
}

export function aggregateByDay(actions: GameActionRecord[]) {
  const days = new Map<string, CalendarDay>();

  for (const action of actions) {
    const date = dateToDateKey(action.actionDate);
    const existing = days.get(date) ?? {
      date,
      counts: emptyCounts(),
      totalXp: 0,
    };

    existing.counts[action.type] += 1;
    existing.totalXp += action.xp;
    days.set(date, existing);
  }

  return days;
}

export function buildMonthCalendar(actions: GameActionRecord[], monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  const dayMap = aggregateByDay(actions);
  const calendar: CalendarDay[] = [];

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = `${monthKey}-${String(day).padStart(2, "0")}`;
    calendar.push(
      dayMap.get(date) ?? {
        date,
        counts: emptyCounts(),
        totalXp: 0,
      },
    );
  }

  return calendar;
}

export function calculateCallingStreak(actions: GameActionRecord[], todayKey = getLocalDateKey()) {
  const callDays = new Set(
    actions
      .filter((action) => action.type === "COLD_CALL")
      .map((action) => dateToDateKey(action.actionDate)),
  );

  const cursor = dateKeyToDate(todayKey);
  let streak = 0;
  let hasStarted = false;

  for (let guard = 0; guard < 730; guard += 1) {
    const weekday = cursor.getUTCDay();
    const dateKey = dateToDateKey(cursor);

    if (weekday === 0 || weekday === 6) {
      cursor.setUTCDate(cursor.getUTCDate() - 1);
      continue;
    }

    if (callDays.has(dateKey)) {
      streak += 1;
      hasStarted = true;
    } else if (hasStarted || dateKey < todayKey) {
      break;
    }

    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return streak;
}

export function buildDashboardData(
  actions: GameActionRecord[],
  user: DashboardData["user"],
  todayKey = getLocalDateKey(),
  monthKey = todayKey.slice(0, 7),
): DashboardData {
  const totalXp = actions.reduce((total, action) => total + action.xp, 0);
  const totalClients = actions.filter((action) => action.type === "SIGNED_CLIENT").length;
  const calendar = buildMonthCalendar(actions, monthKey);
  const today = calendar.find((day) => day.date === todayKey) ?? {
    date: todayKey,
    counts: emptyCounts(),
    totalXp: 0,
  };

  return {
    user,
    totalXp,
    totalClients,
    level: getLevel(totalXp),
    clientProgressPercent: Math.min(100, Math.round((totalClients / CLIENT_GOAL) * 100)),
    callingStreak: calculateCallingStreak(actions, todayKey),
    todayKey,
    monthKey,
    calendar,
    today,
    recentActions: [...actions]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 12)
      .map((action) => ({
        id: action.id,
        type: action.type,
        label: ACTION_BY_TYPE[action.type].label,
        xp: action.xp,
        date: dateToDateKey(action.actionDate),
        createdAt: action.createdAt.toISOString(),
      })),
  };
}
