# RoyerGym Backend — Phase 1 Foundation

Starter backend for the RoyerGym Android/iOS app and React admin dashboard.

## Stack
- Node.js + Express + TypeScript
- PostgreSQL + Prisma
- JWT access tokens + bcrypt password hashing
- Zod validation, Helmet, CORS, rate limiting

## Requirements
- Node.js 20.19+ or 22.12+ (use an active LTS release)
- PostgreSQL 15+
- npm

## Setup
1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` and strong random JWT secrets in `.env`.
3. Open a terminal in this folder and run:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

The API runs at `http://localhost:4000`.
Health check: `http://localhost:4000/api/health`

## First admin
This starter intentionally does not create a public admin-registration endpoint.
Create the first admin using a trusted seed process after setting `SEED_ADMIN_EMAIL`
and `SEED_ADMIN_PASSWORD` in `.env`:

```bash
npm run seed:admin
```

Do not use a real member's password for local testing. Never commit `.env`.

## API
- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/auth/me` (Bearer access token)

Login body:
```json
{ "email": "owner@example.com", "password": "your-password" }
```

## Important implementation notes
- Payment status must only be finalized after verifying Razorpay webhook signatures server-side.
- Biometric device integration depends on the exact device model and vendor API.
- This is the foundation module, not the complete gym application. Membership, payment,
  attendance, grace access, workouts, crowd tracking and reports will be added in later modules.
