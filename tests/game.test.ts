import { describe, expect, it } from "vitest";
import {
  aggregateByDay,
  buildDashboardData,
  calculateCallingStreak,
  dateKeyToDate,
  getLevel,
  type GameActionRecord,
} from "@/lib/game";

function action(
  type: GameActionRecord["type"],
  date: string,
  xp: number,
  id = `${type}-${date}-${xp}`,
): GameActionRecord {
  return {
    id,
    type,
    xp,
    actionDate: dateKeyToDate(date),
    createdAt: dateKeyToDate(date),
    note: null,
  };
}

describe("game calculations", () => {
  it("calculates XP levels from fixed thresholds", () => {
    expect(getLevel(0).current).toBe(1);
    expect(getLevel(200).current).toBe(2);
    expect(getLevel(499).current).toBe(2);
    expect(getLevel(500).current).toBe(3);
    expect(getLevel(5400).current).toBe(10);
  });

  it("aggregates daily counts and XP", () => {
    const days = aggregateByDay([
      action("COLD_CALL", "2026-04-27", 5, "a"),
      action("COLD_CALL", "2026-04-27", 5, "b"),
      action("BOOKED_CALL", "2026-04-27", 15, "c"),
    ]);

    const day = days.get("2026-04-27");

    expect(day?.counts.COLD_CALL).toBe(2);
    expect(day?.counts.BOOKED_CALL).toBe(1);
    expect(day?.totalXp).toBe(25);
  });

  it("continues calling streaks across weekends", () => {
    const streak = calculateCallingStreak(
      [
        action("COLD_CALL", "2026-04-24", 1),
        action("COLD_CALL", "2026-04-27", 1),
        action("COLD_CALL", "2026-04-28", 1),
      ],
      "2026-04-28",
    );

    expect(streak).toBe(3);
  });

  it("separates XP from client stars", () => {
    const data = buildDashboardData(
      [
        action("COLD_CALL", "2026-04-28", 5, "a"),
        action("SIGNED_CLIENT", "2026-04-28", 200, "b"),
      ],
      { username: "test", displayName: "Test" },
      "2026-04-28",
    );

    expect(data.totalXp).toBe(205);
    expect(data.totalClients).toBe(1);
    expect(data.level.current).toBe(2);
  });
});
