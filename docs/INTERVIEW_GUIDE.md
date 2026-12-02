# Senior engineer interview guide

Use this project to explain decisions, trade-offs and failure modes—not merely list technologies.

## React and Next.js

1. Why use Server Components by default? Explain server-only data access, reduced client JavaScript and the client boundary.
2. What causes a Client Component subtree to be included in the client bundle?
3. Explain hydration and common hydration mismatch causes.
4. When would you use Suspense, streaming and route-level loading UI?
5. Explain Next.js caching and revalidation. Distinguish request memoization, data cache and route rendering behavior for the version you use.
6. How would you diagnose slow interaction (INP) or a large LCP?

## TypeScript and JavaScript

1. Explain structural typing, generics, discriminated unions and type narrowing.
2. Explain closures and stale closure bugs in React.
3. Explain the event loop, microtasks and macrotasks.
4. Compare Promise.all, allSettled, race and any.
5. Explain referential equality and why memoization is not a default optimization.

## Backend and database

1. Why is Membership a separate model rather than organizationId on User?
2. How do composite indexes support real query patterns?
3. Explain transactions, isolation levels and optimistic concurrency.
4. How do you prevent cross-tenant data leakage?
5. Why store money as integer minor units or a decimal type rather than floating point?
6. How do you handle pagination at scale? Compare offset and cursor pagination.

## System design

Design a multi-tenant analytics dashboard:
- Define users, organizations, roles and tenant boundaries.
- Define API contracts and pagination.
- Discuss aggregation strategy and caching.
- Discuss database indexes and query plans.
- Discuss auditability, observability, security and failure recovery.
- Discuss how the system changes at 10x and 100x usage.

## Project-specific discussion

Be transparent: this repository is a starter/reference implementation. Do not claim features marked incomplete in ROADMAP as production-complete. Be ready to describe what you implemented personally, what you tested, and what you would improve next.
