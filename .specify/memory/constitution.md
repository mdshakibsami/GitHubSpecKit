<!--
Sync Impact Report

Version change: [UNSET] -> 1.0.0
Modified principles: Added security, maintainability, testability, code quality, observability
Added sections: Security & Technical Constraints; Development Workflow
Removed sections: None
Templates reviewed: .specify/templates/plan-template.md ✅ updated / .specify/templates/spec-template.md ✅ updated / .specify/templates/tasks-template.md ✅ updated
Follow-up TODOs: RATIFICATION_DATE (deferred) - must be set by project owners
-->

# RSS Feed Reader Constitution

## Core Principles

### 1. Security By Default (NON-NEGOTIABLE)
All code and configuration MUST follow a "security-first" posture. For this project that means: validate and sanitize any external input before use; never render untrusted HTML without server-side sanitization; use timeouts and limits for any network operations; run `npm audit` (or equivalent) on dependency changes and block merges for critical vulnerabilities until remediated or formally accepted. For the MVP (no network fetches) treat future fetch functionality as a security-sensitive feature that requires a design review and tests before enablement.

### 2. Maintainable Minimal Architecture
The implementation MUST favor simple, explicit structure that is easy to change. For the MVP: keep frontend and backend responsibilities separated (React + Vite frontend, Express backend), use single-purpose modules, and avoid premature optimization. Code MUST be readable, modular, and accompanied by a short design note when non-obvious choices are made. Refactoring is encouraged; break large files into focused modules when tests or reviews indicate complexity.

### 3. Test-First for Critical Paths
Critical user flows (adding a subscription, listing subscriptions) MUST have automated tests before accepting implementation. For the MVP that means unit tests and a minimal integration test that exercises `POST /api/subscriptions` and `GET /api/subscriptions`. Tests SHOULD be written to fail first (red) and then implemented (green). CI MUST run these tests on every PR and block merges on test failures.

### 4. Code Quality & Review Standards
All changes MUST pass linters and formatters configured in the repo (e.g., ESLint, Prettier) and include clear commit messages. Pull requests MUST include a short description of the change, reference the related spec or task, and receive at least one approving review from a different contributor. Use small, focused PRs that are easy to review and link to tests demonstrating expected behavior.

### 5. Observability & Error Handling
The system MUST emit structured logs for key backend operations (add subscription, list subscriptions, fetch failures when enabled). Errors MUST be handled with clear, actionable messages (server logs + basic user-facing messages). For extended-MVP features that perform network operations, record failures and reason codes; include retry/backoff strategies in design documents, not ad-hoc in PRs.

## Security & Technical Constraints

- **MVP stack**: Node.js backend (Express), React + Vite frontend. This stack is REQUIRED for consistency across the repo for MVP work.
- **Storage**: In-memory storage for MVP only. Persistence is explicitly deferred until Extended-MVP and must be introduced via documented migration steps.
- **Network operations**: Disabled for MVP; any addition of network fetches (feed fetching/parsing) MUST include timeout, error handling, and sanitization design, as well as tests and a security review.
- **CORS & Ports**: Backend MUST be configurable via `PORT` and `FRONTEND_ORIGIN` env vars. CORS policy MUST allow the local dev frontend origin by default and be clearly documented in quickstart.
- **Dependency hygiene**: All dependency additions MUST include justification in the PR description and pass an automated security scan. Avoid heavy libraries unless justified by clear ROI.

## Development Workflow

- **Branching**: Use feature branches for changes (e.g., `feature/subscriptions-add`). Follow conventional commits for clarity where possible.
- **PR gates**: Each PR MUST include passing CI, passing linters, and at least one approving review. Security or constitution violations (see Constitution Check in plan-template) MUST be documented and justified in the PR description.
- **Testing**: Unit tests for new modules and a minimal integration test for `POST`/`GET` subscription endpoints are REQUIRED for MVP changes. Tests MUST be added before implementation for critical paths.
- **Commits & Messages**: Keep commits small and focused. Use present-tense, imperative messages and reference the task or spec ID.

## Governance

Amendments to this constitution follow a documented process: propose a change in a PR referencing this file, include a clear rationale and migration plan (if applicable), and obtain approval from two maintainers. Semantic versioning applies to this document: MAJOR for backward-incompatible governance changes, MINOR for added principles/sections, PATCH for wording/clarity fixes. The maintainers group is responsible for applying the appropriate version bump; if ambiguous, default to PATCH and discuss.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): provide adoption date | **Last Amended**: 2026-05-21

