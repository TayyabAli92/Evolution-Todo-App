# ADR-0001: JWT Forwarding Strategy (Next.js BFF)

- **Status:** Proposed
- **Date:** 2026-01-08
- **Feature:** 001-system-spec
- **Context:** The architecture requires Better Auth for user authentication and mandates that every backend API request includes `Authorization: Bearer <JWT>` (see `specs/001-system-spec/contracts/rest.md`). Better Auth commonly uses HTTP-only cookies for session management, which are not directly usable for cross-origin backend calls as a Bearer token without exposing secrets to the browser. We must choose a safe and maintainable strategy for how the frontend obtains and forwards a JWT to the FastAPI backend while preserving the stable API contract and minimizing token exposure.

## Decision

We will implement a **Backend-for-Frontend (BFF)** layer within the Next.js app:

- **Primary approach**: Next.js **Route Handlers** (server-side) act as a proxy to the FastAPI backend.
- The proxy extracts the authenticated session server-side using Better Auth (via request headers/cookies) and forwards backend requests with `Authorization: Bearer <JWT>`.
- The browser UI calls **only** the Next.js proxy endpoints; the browser does **not** store long-lived JWTs in localStorage.
- The FastAPI backend remains the system-of-record API and enforces:
  - JWT signature verification using `BETTER_AUTH_SECRET`
  - user isolation by deriving `user_id` from token claims and validating `{user_id}` path params

## Consequences

### Positive

- Keeps JWT handling largely server-side, reducing risk of token theft via XSS.
- Preserves the contract law (`Authorization: Bearer <JWT>`) for backend requests.
- Simplifies frontend calling pattern (same-origin calls to Next.js), reducing CORS complexity.
- Centralizes request signing/forwarding logic, making audits and changes easier.

### Negative

- Adds an additional hop (UI → Next.js → FastAPI), increasing latency and operational complexity.
- Requires implementing and maintaining proxy route handlers and consistent error mapping.
- Couples frontend runtime availability to API access (if Next.js is down, clients cannot reach FastAPI through the proxy).

## Alternatives Considered

1. **Direct browser → FastAPI calls with Bearer token**
   - **How**: Retrieve JWT in the browser and attach it to requests.
   - **Pros**: Fewer hops; simpler backend observability.
   - **Cons**: Requires storing/accessing tokens in the browser (localStorage/in-memory), increasing XSS exposure and complexity; Better Auth cookie-based sessions are not naturally exposed as Bearer tokens.

2. **Cookie-based session auth from browser → FastAPI**
   - **How**: Treat FastAPI as same-site and rely on cookies.
   - **Pros**: No token plumbing.
   - **Cons**: Conflicts with the API contract law requiring Bearer JWT on every request.

3. **Next.js Middleware-only enforcement (no page/route handler checks)**
   - **Pros**: Centralized.
   - **Cons**: Not sufficient for authoritative auth; middleware is best for optimistic routing/redirects, not full security enforcement.

## References

- Feature Spec: `specs/001-system-spec/spec.md`
- Implementation Plan: `specs/001-system-spec/plan.md`
- Research: `specs/001-system-spec/research.md` (D2, D3, D5)
- API Contract: `specs/001-system-spec/contracts/rest.md`
- Related ADRs: None
- Evaluator Evidence: `history/prompts/001-system-spec/0005-master-execution-plan.plan.prompt.md`
