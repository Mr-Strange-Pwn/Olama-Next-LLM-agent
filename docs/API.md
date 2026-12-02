# API contract

## GET /api/transactions

Requires an authenticated session.

Query parameters:
- `page`: 1-based page number (default 1)
- `pageSize`: 1–50 (default 10)

Response:
```json
{
  "data": [],
  "page": 1,
  "pageSize": 10,
  "total": 0,
  "totalPages": 0
}
```

The query is scoped to the authenticated user's current organization.

## POST /api/transactions

Requires an authenticated session.

Request:
```json
{
  "customerName": "Aarav Sharma",
  "customerEmail": "aarav@example.com",
  "amountCents": 125000,
  "status": "COMPLETED"
}
```

Validation:
- customer name: 2–120 chars
- valid email
- positive integer amount, bounded to prevent unreasonable input
- status: COMPLETED, PENDING or REFUNDED

The server derives organization ID from the session membership and generates the reference.

## POST /api/ai/chat

Requires authentication and `OPENAI_API_KEY`.

Request:
```json
{
  "messages": [
    { "role": "user", "content": "Summarize SaaS support metrics." }
  ]
}
```

Response: streamed plain text. The current endpoint does not persist conversations or query tenant analytics. Never describe it as a data-aware copilot until retrieval/tool access is implemented with authorization checks.
