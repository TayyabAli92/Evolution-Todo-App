---
id: 3
title: Update-tasks-for-frontend-layout-fixes
stage: tasks
date_iso: 2026-01-22
surface: agent
model: claude-opus-4-5-20251101
feature: restore-todo-ui
branch: 5-restore-todo-ui
user: user
command: /sp.tasks Frontend Fix Execution (STRICT)

## Scope
- **Frontend ONLY**
- ❌ Do NOT touch backend
- ❌ Do NOT modify auth logic
- ❌ Do NOT change APIs, database, env files

---

## Task 1 — Root Layout Verification

- Open `app/layout.tsx`
- Ensure:
  - `<html>` and `<body>` tags exist
  - `{children}` is rendered **once**
  - `{children}` is **not conditional**
  - Header is rendered **above** `{children}`
  - Footer is rendered **below** `{children}`
- Remove any:
  - `if (user)`
  - `if (!user)`
  - auth-based conditions around layout

**Acceptance Criteria**
- App does not disappear
- Layout persists on navigation

---

## Task 2 — Header Component Fix

- Header must:
  - Render on **ALL pages**
  - Not depend on routing mount/unmount
  - Not be conditionally hidden
- Header must show:
  - Home (always)
  - Dashboard (after login)
  - Logout (after login)
- Header must stay visible after login and route change

**Acceptance Criteria**
- Header visible on Home, Dashboard, everywhere

---

## Task 3 — Footer Component Fix

- Footer must:
  - Be rendered from root layout
  - Have **no auth conditions**
- Footer must be visible on **all pages**

**Acceptance Criteria**
- Footer never disappears

---

## Task 4 — Auth UI Condition Correction (CRITICAL)

- Find frontend logic like:
  - `if (!user) return null`
  - Redirects inside components
- Fix so that:
  - Login success does **NOT hide UI**
  - Dashboard is allowed to render
- ❌ Do NOT change auth provider or backend logic

**Acceptance Criteria**
- After login → UI still renders
- No blank screen

---

## Task 5 — Dashboard Page Recovery

- Ensure file exists:
  - `app/dashboard/page.tsx`
- If hooks are used:
  - Add `"use client"`
- Ensure Dashboard:
  - Returns JSX (not `null`)
  - Has no early return blocking render
- Dashboard UI must include:
  - Todo form (UI only)
  - Tags section
  - Filter UI

**Acceptance Criteria**
- `/dashboard` renders immediately after login

---

## Task 6 — Home Page Restoration

- Open `app/page.tsx`
- Ensure Home page renders:
  - Hero section (heading, text, CTA)
  - Todo preview section
  - Feature cards
- Check CSS:
  - No `hidden`
  - No `h-0`
  - No `overflow-hidden`

**Acceptance Criteria**
- Home page fully visible

---

## Task 7 — App Crash & Disappearing Fix

- Remove:
  - Invalid redirects on mount
  - Infinite `router.push`
- Verify:
  - Correct `"use client"` usage
  - No nested layout breaking mount
- Ensure app stays mounted

**Acceptance Criteria**
- App does not auto-close
- No infinite loading

---

## Task 8 — Final Manual Validation (MANDATORY)

Manually confirm:
- App loads and stays open
- Login works
- After login → Dashboard visible
- Header & Footer visible everywhere
- Home page shows Hero + content
- No blank screens
- No frontend console errors

---

## Final Deliverable

- Fully working frontend
- Dashboard visible after login
- Stable routing & layout
- **ZERO backend changes**
- Ready for submission

> ❗ Do NOT mark tasks complete until UI is visually verified.
labels: ["tasks", "frontend", "layout", "ui", "fix"]
spec: "specs/5-restore-todo-ui/spec.md"
ticket: null
adr: null
pr: null
files_yaml:
  - "specs/5-restore-todo-ui/tasks.md"
tests_yaml: []
---

# Update Tasks for Frontend Layout Fixes

## Summary

Updated the tasks file to align with the specific frontend layout and routing fixes required for the Todo App. The tasks now accurately reflect the requirements for fixing UI visibility issues after login.

## Details

The tasks.md file was updated to reflect the specific requirements for fixing frontend rendering issues in the Todo App:

- Root layout verification to ensure proper HTML structure
- Header and Footer component fixes for consistent visibility
- Authentication UI condition corrections to prevent UI hiding after login
- Dashboard page recovery to ensure proper rendering
- Home page restoration to ensure all content displays correctly
- App crash prevention to fix disappearing UI issues

The updated tasks follow the proper format with sequential numbering, user story labels, and specific file paths for each task.

## Outcome

The tasks.md file is now properly aligned with the user's requirements and ready for implementation. Each task is specific enough for an LLM to complete without additional context.

## Evaluation

The updated tasks accurately reflect the requirements specified by the user and follow the proper checklist format. Each task includes specific file paths and clear instructions for implementation.