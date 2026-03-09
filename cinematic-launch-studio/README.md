# Cinematic Launch Studio

Apple-level cinematic product launch website built with Next.js, Three.js, GSAP ScrollTrigger, TailwindCSS, Framer Motion, Lenis, Prisma, and PostgreSQL.

## Tech Stack

- Frontend: Next.js App Router, Three.js (`@react-three/fiber`), GSAP + ScrollTrigger, TailwindCSS, Framer Motion, Lenis
- Backend/API: Next.js Route Handlers (Node runtime)
- Database: PostgreSQL with Prisma ORM
- Admin Auth: JWT in httpOnly cookie
- Uploads: Local `public/uploads` storage (can be swapped to Supabase storage)

## Features

- Cinematic 6-section storytelling scroll journey with sticky 3D canvas
- 3D interactions: cursor lighting, mouse parallax, exploded component animation, orbit viewer
- Performance-minded rendering: dynamic import, mobile fallback, adaptive DPR, preloading hooks
- Secure admin panel:
  - login authentication
  - add/edit/delete products
  - update prices and stock
  - upload product images and 3D models
  - toggle featured and visibility
  - manage homepage hero/pricing content
  - analytics overview cards

## Local Setup

1. Go to project:
   ```bash
   cd cinematic-launch-studio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create env file:
   ```bash
   cp .env.example .env
   ```
4. Set `DATABASE_URL` and admin credentials in `.env`.
5. Generate Prisma client and run migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```
6. Seed admin user and demo products:
   ```bash
   npm run prisma:seed
   ```
7. Start dev server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/products`
- `POST /api/products` (admin)
- `GET /api/products/:id`
- `PUT /api/products/:id` (admin)
- `PATCH /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/upload` (admin)
- `GET /api/homepage`
- `PUT /api/homepage` (admin)

## Database Schema

- Prisma schema: `prisma/schema.prisma`
- SQL schema: `database/schema.sql`

Products table fields (as requested):

- `id`
- `product_name`
- `description`
- `price`
- `stock`
- `images`
- `3d_model_url`
- `category`
- `featured`
- `created_at`

Plus operational fields:

- `visible`
- `updated_at`

## Deployment

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for Vercel and Netlify instructions.
