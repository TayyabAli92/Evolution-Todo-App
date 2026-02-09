<!--
# Sync Impact Report
Version change: 0.0.0 -> 1.0.0
- Added sections: Core Architecture, Development Law, Security & Authentication Law, Data Law
- Modified principles: Full SDD adherence, Authentication mandatory, Neon DB persistence
- Templates updated: plan-template.md, spec-template.md, tasks-template.md (aligned with monorepo)
- Follow-up TODOs: Initial ratification date set to today.
-->

# Hackathon Todo Constitution

## Core Principles

### I. Spec-Driven Development (SDD)
All development strictly follows the sequence: Write Spec → Generate Plan → Break into Tasks → Implement via Claude Code. No manual coding or phase skipping is permitted.

### II. Authentication Mandatory
All users must authenticate using Better Auth (JWT-based). No unauthenticated route access is allowed. Every API request must include a valid Authorization: Bearer <JWT> header.

### III. Data Isolation & Security
The backend must verify user ownership for every database operation. All API responses must be filtered by the authenticated user ID. Unauthorized requests must return a 401 status code.

### IV. Monorepo Integrity
The project maintains a strict monorepo structure with Next.js (App Router) for the frontend and Python FastAPI for the backend. Code sharing is limited to defined specifications.

### V. Persistent Database
Neon Serverless PostgreSQL (via SQLModel ORM) is the sole source of truth. All task data must be persistent and user-scoped.

### VI. Agentic Dev Stack
All execution is controlled via .claude/agents and .claude/skills. Spec-Kit Plus serves as the immutable source of truth for all requirements and plans.

## Functional Scope

### Hierarchy of Complexity
- Basic: CRUD operations (Add, Delete, Update, View, Mark Complete)
- Intermediate: Priorities, Categories, Search, Filter, Sort
- Advanced: Recurring tasks, Reminders, and Intelligent dev stack behaviors

## Development Workflow

### API & UI Contracts
Endpoints defined in `/specs/api/rest-endpoints.md` must remain stable. The frontend is restricted to Next.js components with no direct database access.

## Governance

### Amendment Procedure
The constitution supersedes all other practices. Amendments require documentation, architectural review, and a migration plan for affected specifications or code.

### Compliance
All PRs and agent executions must verify compliance with these principles. Complexity must be justified in implementation plans.

**Version**: 1.0.0 | **Ratified**: 2026-01-08 | **Last Amended**: 2026-01-08
