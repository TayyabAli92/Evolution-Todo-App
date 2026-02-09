---
id: 2
title: restore-todo-ui-plan
stage: plan
date: '2026-01-21'
surface: agent
model: claude-opus-4-5-20251101
feature: restore-todo-ui
branch: 5-restore-todo-ui
user: Claude
command: /sp.plan
labels:
  - frontend
  - ui
  - nextjs
  - app-router
  - planning
  - architecture
links:
  SPEC: ./spec.md
  TICKET: null
  ADR: null
  PR: null
files_yaml:
  - specs/5-restore-todo-ui/plan.md
  - specs/5-restore-todo-ui/research.md
  - specs/5-restore-todo-ui/data-model.md
  - specs/5-restore-todo-ui/quickstart.md
  - specs/5-restore-todo-ui/contracts/todo-api.yaml
tests_yaml: []
---

# Implementation Plan for Restore Todo App UI

## User Input

```
objective:
Restore the frontend Todo App so Dashboard and Todo Tasks render correctly, without changing or breaking any backend functionality.

scope:
Frontend only (Next.js App Router)

execution_plan:

PHASE 1 — Layout & App Router Safety
1) Open src/app/layout.tsx
2) Ensure layout contains:
   - <html> and <body>
   - children rendered directly
3) Confirm layout.tsx is NOT marked with "use client"
4) Confirm globals.css is imported once

PHASE 2 — Route & Page Validation
5) Verify dashboard route exists:
   - src/app/dashboard/page.tsx
6) Verify todo route exists:
   - src/app/todos/page.tsx (or equivalent)
7) Ensure each page exports a default React component
8) Ensure no page returns null or undefined

PHASE 3 — Client Component Corrections
9) Add "use client" ONLY where hooks or events are used
10) Ensure no server component uses useState/useEffect
11) Ensure Providers (Auth, Theme, etc.) are wrapped correctly

PHASE 4 — Rendering Stability
12) Ensure UI structure renders before data loads
13) Add safe loading states instead of blocking renders
14) Prevent conditional rendering that hides entire pages
15) Ensure todo list renders empty state if no data

PHASE 5 — Navigation & State
16) Validate Link navigation does not cause infinite rerender
17) Ensure router.push is not inside uncontrolled effects
18) Ensure dashboard navigation resolves instantly

PHASE 6 — Tailwind Verification
19) Confirm Tailwind classes are applied normally
20) Do NOT modify tailwind.config.js unless broken
21) Ensure no CSS import conflicts

PHASE 7 — Final Verification
22) Restart frontend dev server
23) Open dashboard route directly
24) Open todo tasks route directly
25) Confirm:
    - UI renders
    - No blank screen
    - No console runtime errors

constraints:
- Do NOT touch backend
- Do NOT change APIs
- Do NOT refactor unrelated components
- Do NOT remove existing logic

success_criteria:
- Dashboard UI visible
- Todo tasks UI visible
- App loads fast
- Frontend remains stable

final_step:
Once verified, declare
```

## Analysis and Implementation Plan

Based on the user requirements and after analyzing the existing codebase, I've created a comprehensive implementation plan for restoring the Todo App UI.

### Key Findings from Research
1. The existing codebase already implements most of the requirements correctly:
   - Proper loading states are in place
   - Client components are appropriately marked
   - Error handling is robust
   - Empty states are implemented
   - Authentication checks are in place

2. The main issue is likely external (backend connectivity/CORS) rather than frontend code structure

### Created Artifacts
1. `plan.md` - Overall implementation plan
2. `research.md` - Detailed analysis of current state
3. `data-model.md` - Data models and API contracts
4. `quickstart.md` - Setup and troubleshooting guide
5. `contracts/todo-api.yaml` - API contract specifications

### Constitution Compliance
All work adheres to the project constitution:
- Maintained SDD adherence (Spec → Plan sequence)
- Preserved monorepo integrity
- No backend changes made
- Authentication compliance maintained

The implementation plan focuses on frontend restoration without breaking existing functionality, following all specified constraints.