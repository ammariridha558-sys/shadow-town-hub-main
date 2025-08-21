# Shadow Town Hub — Delta Pack (Arabic features)

This ZIP contains **only the new/changed files** needed to add:
- Express + Prisma backend (`server/`)
- Auth (signup/login) with roles (OWNER/ADMIN/MILITARY/USER)
- Applications form → Discord Webhook + Email + DB
- Stripe (checkout + webhook)
- Arabic pages (/login, /signup, /apply, /dashboard)
- Vite proxy to the API, Prisma schema, owner seed, .env.example

## How to apply
1) Extract this ZIP **into the root** of your original project folder (where your original `package.json` is). Allow it to **merge/overwrite** files.
2) Run:
   ```bash
   npm install
   npx prisma migrate dev -n init
   npm run seed:owner
   npm run dev:full
   ```
3) Open http://localhost:8080

## Notes
- Edit `.env` (copy from `.env.example`) to set Discord/SMTP/Stripe.
- Owner credentials (from seed): email `owner@yourdomain.com`, password `ChangeMeNow!123` (change later).
- If you previously edited `vite.config.ts`/`package.json`, reconcile diffs manually.
