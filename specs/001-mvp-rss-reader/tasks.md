# Tasks for MVP RSS Reader

Phase 1: Setup

- [ ] T001 Initialize backend package and scripts in backend/package.json
- [ ] T002 [P] Create backend entry `backend/src/index.js` with Express app scaffold
- [ ] T003 [P] Create backend in-memory store `backend/src/subscriptions.js`
- [ ] T004 [P] Add backend dev scripts and nodemon config (backend/package.json)
- [ ] T005 Initialize frontend package and scripts in frontend/package.json
- [ ] T006 [P] Create frontend Vite entry `frontend/src/main.jsx` and `frontend/index.html`
- [ ] T007 [P] Create frontend `frontend/src/App.jsx` component with placeholder UI

Phase 2: Foundational (blocking prerequisites)

- [ ] T008 Implement `GET /api/subscriptions` in `backend/src/index.js` (returns JSON array)
- [ ] T009 Implement `POST /api/subscriptions` in `backend/src/index.js` (accepts `{url}` and returns created subscription)
- [ ] T010 Implement in-memory helpers in `backend/src/subscriptions.js` (create, list, generate id, record timestamp)
- [ ] T011 Enable CORS and environment-configurable `PORT` and `FRONTEND_ORIGIN` in `backend/src/index.js`
- [ ] T012 Add minimal backend integration tests `backend/tests/subscriptions.test.js` exercising POST and GET

Phase 3: User Story Implementation

User Story: Add Feed Subscription by URL (Priority: P1)

- [ ] T013 [US1] Implement add-subscription form UI in `frontend/src/App.jsx` (input + "Add" button)
- [ ] T014 [US1] Implement frontend API call POST `/api/subscriptions` in `frontend/src/App.jsx` and update local state
- [ ] T015 [US1] Add integration test `backend/tests/add_subscription.integration.test.js` or `frontend/tests/add_subscription.test.jsx` validating end-to-end add flow

User Story: Display Subscription List (Priority: P1)

- [ ] T016 [US2] Implement frontend logic to fetch `GET /api/subscriptions` and maintain subscription state in `frontend/src/App.jsx`
- [ ] T017 [US2] Render subscription list in `frontend/src/App.jsx` showing `url` and `addedAt` for each entry
- [ ] T018 [US2] Add frontend unit test `frontend/tests/App.test.jsx` verifying list rendering after adding subscriptions

Final Phase: Polish & Cross-cutting Concerns

- [ ] T019 Add or update `specs/001-mvp-rss-reader/quickstart.md` with exact dev run commands
- [ ] T020 [P] Add repository-level scripts (root `package.json` or README) describing how to run frontend + backend concurrently
- [ ] T021 Commit changes on feature branch and open a PR (`.github/copilot-instructions.md` updated already)

Dependencies (high-level)

- `T008,T009,T010` must complete before `T013,T014,T016,T017` (backend API first)
- Frontend scaffolding tasks `T005,T006,T007` may run in parallel with backend scaffolding `T001,T002,T003,T004`

Parallel execution examples

- Example A (parallel): `T001, T005` (init backend and frontend packages) can run together
- Example B (parallel): `T002, T003, T006, T007` (create source files) can run together
- Example C (serial): Finish `T008,T009,T010` (backend API) then run `T013,T014,T016,T017` (frontend integration)

Independent test criteria (per user story)

- US1 (Add Feed): Automated integration test that posts `{url}` to `/api/subscriptions` and verifies response contains created `url` and `addedAt` timestamp
- US2 (Display List): Component/unit test that renders `App.jsx`, simulates adding two subscriptions, and verifies both appear in the rendered list

Implementation strategy

- Deliver MVP in two short iterations:
  1. Iteration A (backend core + scaffolding): `T001`-`T012` — implement stable API with tests
  2. Iteration B (frontend + integration): `T013`-`T018` — implement UI, wire to API, add UI tests
- Keep scope minimal: no URL validation, no persistence, no feed fetching

Files to create (explicit)

- backend/package.json
- backend/src/index.js
- backend/src/subscriptions.js
- backend/tests/subscriptions.test.js
- frontend/package.json
- frontend/index.html
- frontend/src/main.jsx
- frontend/src/App.jsx
- frontend/tests/App.test.jsx
- specs/001-mvp-rss-reader/quickstart.md (exists, review/update)

Task summary

- Total tasks: 21
- Tasks for US1: 3 (T013–T015)
- Tasks for US2: 3 (T016–T018)
- Parallelizable tasks identified: T002,T003,T006,T007,T010,T020
