# PulseBoard

PulseBoard is a portfolio-grade, multi-tenant analytics SaaS reference application built with Next.js, TypeScript, PostgreSQL and Prisma. It demonstrates server-first data access, tenant-scoped queries, credentials authentication, dashboard analytics, transaction search, team visibility and an optional streaming AI copilot.

> This is an educational reference implementation, not a fully audited production SaaS. Review the security checklist in `docs/SECURITY.md` before exposing it publicly.

## Features included

- Next.js App Router with Server Components by default
- PostgreSQL + Prisma 7 driver adapter
- Auth.js credentials sign-in and registration
- Password hashing with bcrypt
- User / Organization / Membership relationship with per-organization role
- Organization-scoped dashboard metrics and transaction queries
- Search, status filter and pagination for transactions
- Team member read view
- Zod-validated transaction API
- Optional OpenAI-compatible streaming chat endpoint
- Vitest and Playwright starter tests
- Docker Compose PostgreSQL and GitHub Actions CI

## Requirements

- Node.js 22.18+ (use a current supported LTS release)
- npm
- Docker Desktop with Linux containers / Docker Engine running
- Git

## Setup (Windows PowerShell)

```powershell
# 1. Extract this project and enter its directory
cd pulseboard

# 2. Install dependencies
npm install

# 3. Create local environment file
Copy-Item .env.example .env

# 4. Start PostgreSQL
docker compose up -d
docker compose ps

# 5. Generate Prisma Client and apply schema
npx prisma generate
npx prisma migrate dev --name init

# 6. Load demo data
npm run db:seed

# 7. Start the app
npm run dev
```

Open http://localhost:3000.

### Demo account

- Email: `demo@pulseboard.dev`
- Password: `PulseBoardDemo123!`

Change or remove this demo account before any public deployment. Registration is also available at `/register`.

## Environment

`.env.example` lists the required variables:

- `DATABASE_URL`: PostgreSQL connection string
- `AUTH_SECRET`: long random secret used by Auth.js
- `OPENAI_API_KEY`: optional; required only for the AI copilot
- `OPENAI_MODEL`: optional model identifier

Generate a secret with:

```powershell
# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Paste the generated value into `.env` as `AUTH_SECRET`.

## Useful commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run db:studio
```

## Routes

| Route | Purpose |
|---|---|
| `/login` | Sign in |
| `/register` | Create user and initial workspace |
| `/dashboard` | Tenant-scoped analytics |
| `/transactions` | Search, status filter, pagination |
| `/team` | Workspace membership list |
| `/copilot` | Optional streaming AI assistant |
| `GET /api/transactions` | Tenant-scoped paginated transaction API |
| `POST /api/transactions` | Validated transaction creation |
| `POST /api/ai/chat` | Authenticated streaming chat |

## Architecture

See `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/API.md`, `docs/ROADMAP.md` and `docs/INTERVIEW_GUIDE.md`.

## Important implementation notes

1. The current workspace helper selects the user's first membership. A production multi-workspace product should add an explicit workspace selector and persist the selected organization safely.
2. The Team page is read-only. Invitations, role changes and member removal are intentionally left as a well-defined extension.
3. The AI endpoint streams text from an OpenAI-compatible Chat Completions API. It does not have RAG, tool calling, durable conversation history, moderation or per-tenant usage metering yet.
4. Add rate limiting, CSRF/origin protections where applicable, audit logs, secure invitation flows, observability and backups before production.
5. The sample dashboard chart uses recent transactions fetched for the overview; replace with a date-bucketed aggregate query for production reporting.

## Portfolio presentation checklist

- Replace demo data with realistic seeded data.
- Add screenshots and a 2–3 minute walkthrough.
- Explain tenant isolation and role checks in the README.
- Add tests for tenant boundaries and unauthorized access.
- Deploy with managed PostgreSQL and set environment variables in the hosting platform.
- Never commit `.env` or production secrets.
