# Cold Calling Game

A Vercel-ready Next.js app that turns cold calling for 50 website clients into a simple game.

## Stack

- Next.js App Router
- TypeScript
- Prisma 7
- Postgres
- NextAuth credentials auth
- Vitest

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL`.

3. Generate Prisma Client:

```bash
npm run prisma:generate
```

4. Run the migration and seed the real/test users:

```bash
npm run prisma:migrate
npm run prisma:seed
```

Seeded users:

- `cosmo` / `coldcall123`
- `test` / `test1234`

5. Start the app:

```bash
npm run dev
```

## Scripts

- `npm run dev`: start the local app
- `npm run build`: production build
- `npm run lint`: lint
- `npm test`: run game logic tests
- `npm run prisma:migrate`: apply local Prisma migrations
- `npm run prisma:seed`: seed users
