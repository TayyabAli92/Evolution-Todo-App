---
id: 3
title: restore-todo-ui-tasks
stage: tasks
date: '2026-01-21'
surface: agent
model: claude-opus-4-5-20251101
feature: restore-todo-ui
branch: 5-restore-todo-ui
user: Claude
command: /sp.tasks
labels:
  - frontend
  - ui
  - nextjs
  - app-router
  - tasks
  - implementation
links:
  SPEC: ../spec.md
  PLAN: ./plan.md
  TICKET: null
  ADR: null
  PR: null
files_yaml:
  - specs/5-restore-todo-ui/tasks.md
tests_yaml: []
---

# Tasks for Restore Todo App UI

## User Input

```
TASK 1 — Root Layout Safety
- Open src/app/layout.tsx
- Verify <html> and <body> tags exist
- Ensure children are rendered
- Confirm NO "use client" directive
- Confirm globals.css is imported once

TASK 2 — Route Presence Check
- Confirm src/app/dashboard/page.tsx exists
- Confirm src/app/todos/page.tsx (or tasks page) exists
- Ensure each page exports default component

TASK 3 — Client Component Fix
- Add "use client" ONLY to components using:
  - useState
  - useEffect
  - event handlers
- Ensure no hooks are used in server components

TASK 4 — Provider Wrapping
- Verify AuthProvider (or similar) wraps children correctly
- Ensure providers do not block rendering

TASK 5 — Safe Data Rendering
- Ensure UI renders before API data loads
- Add loading UI instead of returning null
- Add empty-state UI for todo list

TASK 6 — Todo List Rendering
- Ensure todo list component:
  - maps safely over data
  - uses stable keys
  - renders empty state if list is empty

TASK 7 — Dashboard Rendering
- Ensure
```

## Generated Tasks

Based on the user requirements and existing specifications, I've created a comprehensive tasks file (specs/5-restore-todo-ui/tasks.md) with 44 specific, actionable tasks organized across 6 phases:

### Phase 1: Setup (Tasks T001-T003)
Basic verification of project structure

### Phase 2: Foundational Tasks (Tasks T004-T007)
Core structure verification

### Phase 3: [US1] View Dashboard and Todo Lists (Tasks T008-T020)
Focus on ensuring pages render properly with loading and empty states

### Phase 4: [US2] Navigate Between App Sections (Tasks T021-T027)
Focus on navigation stability and provider correctness

### Phase 5: [US3] See Loading and Error States (Tasks T028-T034)
Focus on error handling and robust UI rendering

### Phase 6: Polish & Cross-Cutting Concerns (Tasks T035-T044)
Final verification and cleanup

Each task follows the required checklist format with:
- Checkbox notation
- Sequential task IDs (T001, T002, etc.)
- Parallel markers [P] where applicable
- User story labels [US1], [US2], [US3] as appropriate
- Specific file paths for each task

The tasks are designed to be immediately executable with clear, specific instructions for each step.