# Delivery roadmap

This roadmap intentionally prioritizes a demonstrable, bounded project. It should be executed alongside interview preparation and job applications, not instead of them.

## Milestone 1 — Foundation

- [x] App Router / TypeScript structure
- [x] Docker PostgreSQL configuration
- [x] Prisma schema and client setup
- [x] Dashboard shell and navigation
- [ ] Run migrations and verify locally

## Milestone 2 — Core SaaS

- [x] Credentials authentication starter
- [x] Registration creates first workspace and OWNER membership
- [x] Organization membership model
- [x] Tenant-scoped dashboard and transactions
- [ ] Add workspace switcher
- [ ] Add explicit permission policy service
- [ ] Add member invitation and role management

## Milestone 3 — Analytics and quality

- [x] Dashboard metrics from database
- [x] Revenue chart UI
- [x] Transaction search/status filter/pagination
- [x] API validation and pagination
- [ ] Add date-range aggregation and CSV export
- [ ] Add loading/error/empty states and accessibility pass
- [ ] Add unit/integration tests for service and API behavior

## Milestone 4 — AI copilot

- [x] Authenticated streaming chat endpoint
- [x] Client streaming UI
- [ ] Persist conversations and messages
- [ ] Add authorized analytics tools
- [ ] Add knowledge-base retrieval (RAG)
- [ ] Add rate limits, usage budget and moderation

## Milestone 5 — Production readiness

- [x] Docker Compose for local PostgreSQL
- [x] CI quality workflow starter
- [x] Vitest and Playwright starter
- [ ] Add test database and CI database service
- [ ] Deploy app and managed PostgreSQL
- [ ] Configure secrets and production migrations
- [ ] Add monitoring, backup and security controls
- [ ] README screenshots and demo recording

## Suggested schedule to Jan 1

- Nov 30–Dec 3: run the starter, finish schema, learn React/Next rendering.
- Dec 4–10: strengthen auth, tenant boundaries, API contracts and PostgreSQL.
- Dec 11–17: analytics, transactions, performance, accessibility and tests.
- Dec 18–24: AI persistence/RAG basics, deployment and CI.
- Dec 25–Jan 1: security review, demo, architecture explanation and mock interviews.

Keep job applications active every week. A project is supporting evidence, not a reason to postpone the job search.
