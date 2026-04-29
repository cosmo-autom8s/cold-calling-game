import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const users = [
  {
    username: "cosmo",
    email: "cosmo@example.com",
    displayName: "Cosmo",
    password: "coldcall123",
  },
  {
    username: "test",
    email: "test@example.com",
    displayName: "Test Account",
    password: "test1234",
  },
];

for (const user of users) {
  const passwordHash = await bcrypt.hash(user.password, 12);

  await prisma.user.upsert({
    where: { username: user.username },
    update: {
      email: user.email,
      displayName: user.displayName,
      passwordHash,
    },
    create: {
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      passwordHash,
    },
  });
}

await prisma.$disconnect();

console.log("Seeded users: cosmo / coldcall123, test / test1234");
