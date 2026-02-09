# Project Overview — Hackathon Todo

## System purpose and vision
Hackathon Todo is a production-quality, multi-user Todo web application that enables authenticated users to manage tasks (create, view, update, delete, and mark complete) with strict per-user data isolation.

## Agentic development philosophy
This repository is built using Spec-Driven Development (SDD): specifications are the source of truth and drive all implementation work.

## Role of Claude orchestration
Claude (via Spec-Kit + `.claude/agents` and `.claude/skills`) coordinates the lifecycle:
- Constitution → Specify → Plan → Tasks → Implement → Validate
- No manual coding outside Claude-executed tasks
- Architectural decisions are proposed and captured via ADRs when needed
