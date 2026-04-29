"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { updateDayCounts } from "@/app/actions";
import { ACTIONS } from "@/lib/game-config";
import type { DashboardData, DayCounts } from "@/lib/game";

type CalendarViewProps = {
  data: DashboardData;
};

export function CalendarView({ data }: CalendarViewProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [selectedDate, setSelectedDate] = useState(data.todayKey);

  const selectedDay = useMemo(
    () =>
      data.calendar.find((day) => day.date === selectedDate) ?? {
        date: selectedDate,
        counts: data.today.counts,
        totalXp: data.today.totalXp,
      },
    [data.calendar, data.today.counts, data.today.totalXp, selectedDate],
  );

  const [draftCounts, setDraftCounts] = useState<DayCounts>(selectedDay.counts);

  function selectDate(date: string) {
    const day = data.calendar.find((calendarDay) => calendarDay.date === date);
    setSelectedDate(date);
    setDraftCounts(day?.counts ?? data.today.counts);
  }

  async function saveDayCounts() {
    setIsSaving(true);

    try {
      await updateDayCounts({ date: selectedDate, counts: draftCounts });
      router.refresh();
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Calendar</p>
          <h1>Quest Log</h1>
        </div>
        <nav className="account">
          <Link href="/">Today</Link>
        </nav>
      </header>

      <section className="grid calendarLayout">
        <article className="panel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Month</p>
              <h2>{data.monthKey}</h2>
            </div>
          </div>
          <div className="calendar">
            {data.calendar.map((day) => (
              <button
                key={day.date}
                type="button"
                className={day.date === selectedDate ? "day selected" : "day"}
                onClick={() => selectDate(day.date)}
              >
                <span>{Number(day.date.slice(-2))}</span>
                <small>{day.totalXp} XP</small>
                <small>📞 {day.counts.COLD_CALL}</small>
              </button>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Selected Day</p>
              <h2>{selectedDate}</h2>
            </div>
            <strong>{selectedDay.totalXp} XP</strong>
          </div>
          <div className="countEditor">
            {ACTIONS.map((action) => (
              <label key={action.type}>
                <span>{action.calendarLabel}</span>
                <input
                  min="0"
                  type="number"
                  value={draftCounts[action.type]}
                  onChange={(event) =>
                    setDraftCounts((counts) => ({
                      ...counts,
                      [action.type]: Number(event.target.value),
                    }))
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraftCounts((counts) => ({
                      ...counts,
                      [action.type]: counts[action.type] + 1,
                    }))
                  }
                >
                  +1
                </button>
              </label>
            ))}
          </div>
          <button className="primary" type="button" disabled={isSaving} onClick={saveDayCounts}>
            {isSaving ? "Saving..." : "Save Day Counts"}
          </button>
        </article>
      </section>

      <section className="panel">
        <p className="eyebrow">Recent Activity</p>
        <ul className="activity">
          {data.recentActions.length === 0 ? (
            <li>No actions logged yet.</li>
          ) : (
            data.recentActions.map((action) => (
              <li key={action.id}>
                <span>{action.label}</span>
                <strong>+{action.xp} XP</strong>
                <small>{action.date}</small>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}
