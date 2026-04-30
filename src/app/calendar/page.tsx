import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { CalendarView } from "@/components/calendar-view";
import { authOptions } from "@/lib/auth";
import { buildDashboardData } from "@/lib/game";
import { prisma } from "@/lib/prisma";

type CalendarPageProps = {
  searchParams: Promise<{
    month?: string;
  }>;
};

const monthPattern = /^\d{4}-\d{2}$/;

export default async function CalendarPage({ searchParams }: CalendarPageProps) {
  const session = await getServerSession(authOptions);
  const params = await searchParams;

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

  const requestedMonth = params.month && monthPattern.test(params.month) ? params.month : undefined;
  const data = buildDashboardData(
    user.actions,
    {
      username: user.username,
      displayName: user.displayName,
    },
    undefined,
    requestedMonth,
  );

  return <CalendarView data={data} />;
}
