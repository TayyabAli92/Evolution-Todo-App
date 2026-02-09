---
id: 1
title: Creating project-level skills for Agentic Dev Stack
stage: general
date_iso: 2026-01-07
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: default
command: skill-creator
labels: ["skills", "nextjs", "fastapi", "neon", "better-auth"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
outcome: Created three specialized skills for project orchestration, frontend development, and backend security.
---

### Prompt
Create production-ready skills for this project using Skill Creator, fully aligned with Spec-Kit Plus and Agentic Dev Stack.
Before creating skills, load official documentation using Context7 MCP:
1. context7 - resolve-library-id (query: "How to use Next.js framework for building React applications", libraryName: "Next.js")
2. context7 - resolve-library-id (query: "How to use Neon serverless Postgres database", libraryName: "Neon")
3. context7 - resolve-library-id (query: "How to implement authentication with Better Auth", libraryName: "Better Auth")
After resolving these libraries, create ONLY the following three skills under /skills:
/skills/project-orchestrator/skill.md
/skills/nextjs-frontend-builder/skill.md
/skills/backend-security-enforcer/skill.md
Rules:
- Follow the existing Spec-Kit Plus structure.
- Respect all constraints from /CLAUDE.md and /.claude/**.
- Do NOT create any additional skills.
- Do NOT add extra features beyond project requirements.
- Each skill.md must clearly define: role, responsibilities, scope, constraints, success criteria.

### Response
I have created the three requested skills aligned with Spec-Kit Plus and the project requirements:
1. `skills/project-orchestrator/skill.md`: Manages the SDD lifecycle and cross-stack coordination.
2. `skills/nextjs-frontend-builder/skill.md`: Handles Next.js App Router, patterns, and Better Auth integration.
3. `skills/backend-security-enforcer/skill.md`: Manages FastAPI, SQLModel, and Neon database security.

Each skill defines roles, responsibilities, scope, constraints, and success criteria, incorporating best practices from the loaded documentation (Next.js, Neon, Better Auth).

### Files Created
 - skills/project-orchestrator/skill.md
 - skills/nextjs-frontend-builder/skill.md
 - skills/backend-security-enforcer/skill.md
