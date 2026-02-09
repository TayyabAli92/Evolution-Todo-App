---
id: 1
title: Create-spec-for-frontend-layout-fixes
stage: spec
date_iso: 2026-01-22
surface: agent
model: claude-opus-4-5-20251101
feature: restore-todo-ui
branch: 5-restore-todo-ui
user: user
command: /sp.specify Subject

You are working on an existing Next.js Todo App.

THIS IS A STRICT FRONTEND-ONLY TASK.
DO NOT touch backend, APIs, auth logic, database, or environment files.

CRITICAL PROBLEM (must be solved 100%):

User can LOGIN successfully

After login, ONLY a Logout button is visible

Dashboard page does NOT render

Header, Footer, Hero section are missing or not visible

App sometimes loads then disappears

ROOT CAUSE YOU MUST FIX:

Frontend routing, layout, conditional rendering, or layout mounting issues

This is NOT a backend or auth problem

GOAL:
After login, the user MUST see:

Header (always visible)

Dashboard page with form and sections

Footer (always visible)
Home page MUST show Hero + content correctly.

STRICT RULES (NON-NEGOTIABLE):

FRONTEND ONLY

DO NOT modify backend

DO NOT change auth logic

DO NOT remove existing pages

DO NOT use mock auth

DO NOT hide UI with conditions incorrectly

NO "assume backend is broken" excuses

WHAT TO DO (IN ORDER):

ROOT LAYOUT FIX

Check app/layout.tsx

Ensure <html>, <body>, and {children} are correct

Header + Footer MUST be rendered inside root layout

Ensure nothing conditionally hides {children}

HEADER & FOOTER

Header must render on ALL pages

Footer must render on ALL pages

Header must include:

Home

Dashboard (visible after login)

Logout

Header MUST NOT disappear after navigation

AUTH UI CONDITION FIX (VERY IMPORTANT)

Login works → auth state exists

Dashboard NOT showing = frontend condition bug

FIX:

Wrong if (!user) checks

Wrong redirect logic

Wrong client/server component usage

DO NOT change auth implementation, ONLY respect it correctly

DASHBOARD PAGE

Ensure /dashboard/page.tsx exists

Ensure it is a CLIENT component if using hooks

Dashboard MUST render after login

Dashboard MUST contain:

Todo form (UI only)

Tags section

Filter UI

NO blank screen allowed

HOME PAGE FIX

Home page MUST render:

Hero section (heading, text, button)

Todo preview section

Features cards

Ensure content is not hidden by layout or CSS

RENDERING
labels: ["spec", "frontend", "layout", "routing", "ui"]
spec: "specs/5-restore-todo-ui/spec.md"
ticket: null
adr: null
pr: null
files_yaml:
  - "specs/5-restore-todo-ui/spec.md"
  - "specs/5-restore-todo-ui/checklists/requirements.md"
tests_yaml: []
---

# Create Spec for Frontend Layout Fixes

## Summary

Updated the feature specification for fixing frontend layout and routing issues in the Todo App. The specification now accurately reflects the requirements for fixing UI visibility problems after login, ensuring that Header, Dashboard, and Footer remain visible on all pages.

## Details

The user provided detailed requirements for fixing frontend routing, layout, conditional rendering, and layout mounting issues in the Next.js Todo App. The specification was updated to reflect these specific requirements including:

- Root layout fixes for proper rendering of html, body, and children
- Header and Footer visibility on all pages
- Authentication UI condition fixes
- Dashboard page rendering with required components
- Home page content visibility

## Outcome

Successfully updated the feature specification to accurately capture the requirements for fixing the frontend layout and routing issues. The specification now includes detailed user scenarios, functional requirements, and success criteria that align with the user's requirements.

## Evaluation

The specification meets all the requirements outlined by the user, with clear acceptance scenarios and measurable outcomes. The feature is ready to proceed to the planning phase.