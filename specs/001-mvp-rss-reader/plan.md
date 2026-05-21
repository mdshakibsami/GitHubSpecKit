# Implementation Plan: MVP RSS Reader

**Branch**: `001-mvp-rss-reader` | **Date**: 2026-05-21 | **Spec**: ../001-mvp-rss-reader/spec.md

**Input**: Feature specification from `/specs/001-mvp-rss-reader/spec.md`

**Note**: This plan follows the project's constitution (Node.js + Express backend, React + Vite frontend) and targets the narrow MVP scope: in-memory subscription management (add + list).

## Summary

Build a minimal web application that lets a local user add RSS/Atom feed subscriptions by URL and view the list of subscriptions. The MVP implements a small Express backend exposing a simple subscriptions API (in-memory) and a lightweight React + Vite frontend that posts URLs and renders the returned list.

## Technical Context

**Language/Version**: Node.js 18+ (LTS) for backend; modern JavaScript/TypeScript optional for frontend (React 18, Vite).

**Primary Dependencies**: `express`, `cors`, `nodemon` (dev), `concurrently` (dev). Frontend: `react`, `react-dom`, `vite`.

**Storage**: In-memory array of subscription objects for MVP (no persistence).

**Testing**: Backend: `jest` + `supertest` for minimal integration tests (POST/GET). Frontend: React Testing Library or `vitest` for basic component tests.

**Target Platform**: Local development on Windows, macOS, or Linux (browser + local Node server).

**Project Type**: Web application (separate `backend/` and `frontend/` directories).

**Performance Goals**: Minimal; UI updates must feel instantaneous for small lists. NFR targets from spec apply (UI ready <2s, add action <100ms local).

**Constraints**: No network fetching of feed content for MVP (disabled by constitution). CORS must allow local dev frontend origin.

**Scale/Scope**: Single-user, local proof-of-concept. Not designed for scale or multi-user operation in MVP.

## Constitution Check

GATE: The project's constitution mandates Node.js + Express backend and React + Vite frontend. This plan adheres to those constraints (no violations). Required gates pass.

## Project Structure

### Documentation (this feature)

```text
specs/001-mvp-rss-reader/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── api.md
└── tasks.md   # created later by speckit.tasks
```

### Source Code (repository root)

```text
backend/
├── package.json
├── src/
│   ├── index.js        # Express app (POST /api/subscriptions, GET /api/subscriptions)
│   └── subscriptions.js # in-memory store + helper functions
└── tests/

frontend/
├── package.json
├── src/
│   ├── main.jsx        # Vite entry
│   └── App.jsx         # Add subscription form + list
└── tests/
```

**Structure Decision**: Choose a simple two-folder web app (`backend/` and `frontend/`) to keep responsibilities separated per the constitution and to make testing and future extension straightforward.

## Complexity Tracking

No constitution violations detected. No additional complexity introduced beyond the mandated stack.

