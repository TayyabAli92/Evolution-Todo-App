---
id: 7
title: Document JWT Forwarding Strategy ADR
stage: misc
date: 2026-01-08
surface: agent
model: claude-sonnet-4-5-20250929
feature: 001-system-spec
branch: 001-system-spec
user: local
command: /sp.adr jwt-forwarding-strategy
labels: ["adr", "security", "auth", "architecture"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - history/adr/ADR-0001-jwt-forwarding-strategy.md
tests:
  - None
---

## Prompt

jwt-forwarding-strategy

## Response snapshot

Created ADR-0001 to document the JWT forwarding strategy between Next.js (Better Auth) and the FastAPI backend. The decision adopts a Next.js BFF proxy (Route Handlers) to keep JWT handling server-side while preserving the stable backend contract requiring `Authorization: Bearer <JWT>`.

## Outcome

- ✅ Impact: Captured a cross-cutting auth + security architectural decision for future review.
- 🧪 Tests: None
- 📁 Files: history/adr/ADR-0001-jwt-forwarding-strategy.md
- 🔁 Next prompts: Proceed with implementation tasks that depend on this strategy (frontend proxy routes + backend auth enforcement).
- 🧠 Reflection: The BFF proxy reduces token exposure but adds operational coupling and an extra hop.

## Evaluation notes (flywheel)

- Failure modes observed: ADR creation script not present; used ADR template structure manually.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Add a lightweight ADR creation script for consistent numbering and metadata.
