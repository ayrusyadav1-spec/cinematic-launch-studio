# Deployment Guide

## Vercel (recommended)

1. Push the `cinematic-launch-studio` directory to GitHub.
2. In Vercel, import the repo and set root directory to `cinematic-launch-studio`.
3. Add environment variables from `.env.example`.
4. Set build command to:
   ```bash
   npm run prisma:generate && npm run build
   ```
5. Set output command to default Next.js output.
6. Provision PostgreSQL (Vercel Postgres / Supabase / Neon).
7. Run migrations in a CI step or manually:
   ```bash
   npm run prisma:migrate
   npm run prisma:seed
   ```

## Netlify

1. Install Netlify Next runtime automatically by using a modern Next.js build (Netlify detects this).
2. Set base directory to `cinematic-launch-studio`.
3. Build command:
   ```bash
   npm run prisma:generate && npm run build
   ```
4. Publish directory: `.next` (managed by Netlify Next adapter).
5. Add the same environment variables from `.env.example`.
6. Use a managed Postgres provider (Supabase/Neon/Railway) and set `DATABASE_URL`.

## Post-deploy checklist

- Verify `/admin/login` works with seeded admin credentials.
- Upload at least one GLB model and one product image from admin.
- Confirm homepage featured products update immediately when toggling `featured` and `visible`.
- Run Lighthouse performance checks on desktop and mobile.
