"use server";

import { GameActionType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { ACTIONS, ActionType } from "@/lib/game-config";
import { dateKeyToDate, getActionXp } from "@/lib/game";
import { prisma } from "@/lib/prisma";

const actionTypes = ACTIONS.map((action) => action.type) as [ActionType, ...ActionType[]];

const logActionSchema = z.object({
  type: z.enum(actionTypes),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

const updateCountsSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  counts: z.record(z.enum(actionTypes), z.coerce.number().int().min(0).max(500)),
});

async function requireUserId() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    throw new Error("You must be signed in.");
  }

  return session.user.id;
}

export async function logGameAction(input: z.infer<typeof logActionSchema>) {
  const userId = await requireUserId();
  const parsed = logActionSchema.parse(input);

  await prisma.gameAction.create({
    data: {
      userId,
      type: parsed.type as GameActionType,
      xp: getActionXp(parsed.type),
      actionDate: dateKeyToDate(parsed.date),
    },
  });

  revalidatePath("/");
}

export async function updateDayCounts(input: z.infer<typeof updateCountsSchema>) {
  const userId = await requireUserId();
  const parsed = updateCountsSchema.parse(input);
  const actionDate = dateKeyToDate(parsed.date);

  await prisma.$transaction(async (tx) => {
    await tx.gameAction.deleteMany({
      where: {
        userId,
        actionDate,
        type: {
          in: actionTypes as GameActionType[],
        },
      },
    });

    const rows = Object.entries(parsed.counts).flatMap(([type, count]) =>
      Array.from({ length: count }, () => ({
        userId,
        type: type as GameActionType,
        xp: getActionXp(type as ActionType),
        actionDate,
      })),
    );

    if (rows.length > 0) {
      await tx.gameAction.createMany({
        data: rows,
      });
    }
  });

  revalidatePath("/");
}
