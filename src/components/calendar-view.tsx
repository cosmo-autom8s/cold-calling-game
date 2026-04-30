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

function shiftMonth(monthKey: string, offset: number) {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1 + offset, 1));

  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function formatMonth(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function CalendarView({ data }: CalendarViewProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [selectedDate, setSelectedDate] = useState(data.todayKey);
  const previousMonth = shiftMonth(data.monthKey, -1);
  const nextMonth = shiftMonth(data.monthKey, 1);
  const monthLabel = formatMonth(data.monthKey);
  const monthlyXp = data.calendar.reduce((total, day) => total + day.totalXp, 0);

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
    <main className="gameShell calendarShell">
      <section className="gameBoard calendarBoard" aria-label="Calendar quest log">
        <header className="gameHeader calendarHeader">
          <div className="titlePlaque">
            <h1>Quest Log</h1>
            <p>Calendar Archive</p>
          </div>

          <nav className="playerPanel calendarPlayerPanel">
            <div className="playerShield">📜</div>
            <div>
              <span>View:</span>
              <strong>{monthLabel}</strong>
              <small>{data.user.username}</small>
            </div>
            <Link className="treasureButton" href="/" aria-label="Return to today's quest">
              🏠
            </Link>
          </nav>
        </header>

        <section className="calendarQuestLayout">
          <article className="calendarPanel monthPanel">
            <div className="questBanner calendarBanner">Month Map</div>
            <div className="calendarPanelHeader">
              <Link href={`/calendar?month=${previousMonth}`}>← Previous</Link>
              <div>
                <p>Month</p>
                <h2>{monthLabel}</h2>
              </div>
              <Link href={`/calendar?month=${nextMonth}`}>Next →</Link>
            </div>
            <div className="calendarGrid">
              {data.calendar.map((day) => (
                <button
                  key={day.date}
                  type="button"
                  className={day.date === selectedDate ? "calendarDay selected" : "calendarDay"}
                  onClick={() => selectDate(day.date)}
                >
                  <span className="calendarDayNumber">{Number(day.date.slice(-2))}</span>
                  <strong>{day.totalXp} XP</strong>
                  <small>📞 {day.counts.COLD_CALL}</small>
                </button>
              ))}
              <article className="calendarDay monthlyXpTile">
                <span>Monthly XP</span>
                <strong>{monthlyXp}</strong>
                <small>XP this month</small>
              </article>
            </div>
          </article>

          <article className="calendarPanel dayPanel">
            <div className="questBanner calendarBanner">Day Ledger</div>
            <div className="calendarPanelHeader">
              <div>
                <p>Selected Day</p>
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

        <section className="calendarPanel activityPanel">
          <div className="questBanner calendarBanner">Recent Activity</div>
          <ul className="activity gameActivity">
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
      </section>
    </main>
  );
}
