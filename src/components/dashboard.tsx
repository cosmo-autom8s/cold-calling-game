"use client";

import Link from "next/link";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { logGameAction } from "@/app/actions";
import { ACTIONS, CLIENT_GOAL } from "@/lib/game-config";
import type { ActionType } from "@/lib/game-config";
import type { DashboardData } from "@/lib/game";

type DashboardProps = {
  data: DashboardData;
};

const ACTION_ICONS: Record<ActionType, string> = {
  COLD_CALL: "☎",
  BOOKED_CALL: "📜",
  BUILT_MOCKUP: "🖌",
  FOLLOW_UP_RESPONDED: "✉",
  PRESENTED_MOCKUP: "📹",
  SIGNED_CLIENT: "🤝",
};

export function Dashboard({ data }: DashboardProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  async function runAction(type: ActionType) {
    setIsSaving(true);

    try {
      await logGameAction({ type, date: data.todayKey });
      router.refresh();
    } finally {
      setIsSaving(false);
    }
  }

  const xpTarget = data.level.nextRequiredXp
    ? `${data.totalXp} / ${data.level.nextRequiredXp} XP`
    : `${data.totalXp} XP`;

  return (
    <main className="gameShell">
      <section className="gameBoard" aria-label="50 Client Quest dashboard">
        <header className="gameHeader">
          <div className="titlePlaque">
            <h1>50 Client Quest</h1>
            <p>Cold Calling Game</p>
          </div>

          <div className="playerPanel">
            <div className="playerShield">🛡</div>
            <div>
              <span>Player:</span>
              <strong>{data.user.username}</strong>
              <small>Lv.{data.level.current}</small>
            </div>
            <button
              className="treasureButton"
              type="button"
              aria-label="Logout"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              🧰
            </button>
          </div>
        </header>

        <div className="clientTrack">
          <p>Client Stars</p>
          <div className="clientMilestone bronze">🥉<span>10</span></div>
          <div className="clientMilestone silver">🥈<span>25</span></div>
          <div className="clientMilestone trophy">🏆<span>50</span></div>
          <div className="clientBar">
            <span className="barFill clients" style={{ width: `${data.clientProgressPercent}%` }} />
            <div className="clientStars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}>★</span>
              ))}
            </div>
            <strong>
              {data.totalClients} / {CLIENT_GOAL} Clients
            </strong>
          </div>
        </div>

        <div className="xpTrack">
          <div className="levelBadge">
            <span>Lv.</span>
            <strong>{data.level.current}</strong>
          </div>
          <div className="xpContent">
            <p>Skill XP</p>
            <div className="xpBar">
              <span className="barFill xp" style={{ width: `${data.level.progressPercent}%` }} />
              <strong>{xpTarget}</strong>
            </div>
          </div>
        </div>

        <section className="questBoard">
          <div className="questBanner">Today&apos;s Quest</div>
          <div className="questMeta">
            <span>🗓 Date: {data.todayKey}</span>
            <span>🔥 Streak: {data.callingStreak} days 🔥</span>
          </div>

          <div className="questTiles">
            {ACTIONS.map((action) => (
              <article key={action.type} className="questTile">
                <p>{action.calendarLabel}</p>
                <div className="questValue">
                  <span>{ACTION_ICONS[action.type]}</span>
                  <strong>{data.today.counts[action.type]}</strong>
                </div>
                <button type="button" disabled={isSaving} onClick={() => runAction(action.type)}>
                  +1
                </button>
              </article>
            ))}

            <article className="questTile pointsTile">
              <p>Daily Points</p>
              <strong>{data.today.totalXp}</strong>
              <span>XP earned today</span>
            </article>
          </div>
        </section>

        <nav className="calendarNav">
          <span aria-hidden="true">🧭</span>
          <Link href="/calendar">Open Calendar</Link>
          <span aria-hidden="true">🗺</span>
        </nav>
      </section>
    </main>
  );
}
