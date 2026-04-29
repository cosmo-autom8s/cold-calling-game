import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { CalendarView } from "@/components/calendar-view";
import { authOptions } from "@/lib/auth";
import { buildDashboardData } from "@/lib/game";
import { prisma } from "@/lib/prisma";

export default async function CalendarPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUniqueOrThrow({
    where: { id: session.user.id },
    select: {
      username: true,
      displayName: true,
      actions: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  const data = buildDashboardData(user.actions, {
    username: user.username,
    displayName: user.displayName,
  });

  return <CalendarView data={data} />;
}
