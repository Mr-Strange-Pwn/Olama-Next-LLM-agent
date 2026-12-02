# Architecture

## High-level design

```text
Browser
  |
  v
Next.js App Router
  |-- Server Components: dashboard, transactions, team
  |-- Client Components: charts, interactive AI chat
  |-- Server Actions: registration / sign-in form flows
  |-- Route Handlers: /api/transactions, /api/ai/chat
  |
  v
Server services
  |-- Auth.js session validation
  |-- Current organization resolution
  |-- Zod input validation
  |-- Tenant-scoped business queries
  |
  v
Prisma 7 + PostgreSQL
  |
  +-- User
  +-- Organization
  +-- Membership (role per tenant)
  +-- Transaction
```

## Architectural decisions

### Server-first rendering

Pages query the database in Server Components. This avoids shipping database access code or secrets to the browser and reduces unnecessary client state. Client Components are reserved for interactions that require browser state, such as the chart and streaming copilot.

### Modular monolith

The application is one Next.js deployment. Domain folders under `features/` group UI and domain code. Server services centralize reusable business operations. A separate backend service is not justified for this project's scope.

### Tenant isolation

Every business query must include `organizationId` derived from the authenticated user's membership. Never accept an arbitrary organization ID from a client and trust it. A production extension should centralize tenant authorization in service functions and test cross-tenant access explicitly.

### State placement

- URL search parameters: shareable filters and pagination.
- Server data: database-owned entities and aggregates.
- Local React state: ephemeral chat input and streaming transcript.
- Add Zustand only if a genuinely shared client-side workflow requires it.

### Error and loading strategy

Add route-level `loading.tsx` and `error.tsx` boundaries as the application grows. Validate all external input at the route/action boundary. Return stable error shapes from APIs and avoid exposing database errors to clients.
