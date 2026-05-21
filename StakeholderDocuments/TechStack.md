# Tech stack for RSS Feed Reader

This RSS feed reader is migrating to a Node.js-based full-stack architecture: a React + Vite frontend and an Express.js backend. This stack enables fast MVP delivery, simple tooling for developers, and straightforward evolution to production capabilities.

## Why this stack

Choosing a Node.js + React + Vite stack provides several advantages for an incremental, spec-driven implementation:

1. **Rapid iteration**: `create-vite` + React and Express.js boilerplates start fast and keep build/tooling friction low.
2. **Clear separation of concerns**: Express handles API responsibilities; React handles UI concerns.
3. **Large ecosystem**: NPM packages exist for ORM (Prisma), RSS parsing (`rss-parser`), scheduling (`node-cron`, BullMQ), and HTTP clients (Axios).
4. **Cross-platform & familiar tooling**: Works on Linux/macOS/Windows and uses widely adopted JavaScript tooling.
5. **Incremental growth**: Start with an in-memory subscription list (MVP), then add feed fetching, persistence, and background workers without major rewrites.

## Responsibilities

For the MVP (subscription management only):

**Backend** is responsible for:

- Exposing REST endpoints to add subscriptions and list subscriptions
- Storing subscriptions in memory (transient storage)
- Returning subscription data as JSON

**Frontend** is responsible for:

- Subscription management UI (input field + add button)
- Displaying the list of subscriptions
- Calling the backend API via `fetch` or `axios`

For the Extended-MVP (add feed fetching):

**Backend** adds:

- Fetching and parsing RSS/Atom feeds on demand using `rss-parser`
- Returning feed items from a given subscription endpoint

**Frontend** adds:

- Manual refresh controls
- Displaying feed items (title + link minimum)
- Basic error messages and loading state

## MVP-first implementation approach

To deliver the MVP quickly and with minimal risk:

**MVP (subscription management only):**

- **Storage**: Use a simple in-memory array or map on the Express server. Subscriptions are lost when the server restarts.
- **No feed operations**: Do not add HTTP fetching or parsing yet.
- **Focus**: Implement `POST /api/subscriptions` and `GET /api/subscriptions` on the backend, and a minimal React UI that can add and list subscriptions.

**Extended-MVP (add feed fetching):**

- **HTTP client & parsing**: Add `axios` (or `fetch`) for outgoing HTTP and `rss-parser` for parsing feeds.
- **Refresh**: Start with manual refresh endpoints; later add background polling as a separate concern.
- **Error handling**: Surface simple "failed to load" messages and HTTP status codes; avoid complex retry logic initially.
- **Content display**: Render title and link; sanitize HTML when rendering full content.

This staged approach keeps the core feature (add + list subscriptions) small and testable while enabling safe iteration.

## Local development

### Frontend (React + Vite) setup and cleanup

Use Vite to scaffold a minimal React SPA:

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev
```

Cleanup checklist for a fresh Vite React project before implementing MVP pages:

1. Remove or replace template demo content in `src/App.jsx` and `src/main.jsx` so the app only exposes your MVP routes/components.
2. Replace example static assets that are not needed for the MVP.
3. Ensure only your main route (`/`) is mounted by the app router or root component.

Verify app runs locally via `npm run dev` and opens at `http://localhost:5173` (Vite default).

### Backend (Express) minimal setup

Create a lightweight Express API project:

```bash
mkdir backend && cd backend
npm init -y
npm install express cors
npm install --save-dev nodemon
```

Minimal server example (`backend/index.js`):

```js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

const subscriptions = [];

app.post('/api/subscriptions', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'url required' });
  subscriptions.push({ id: subscriptions.length + 1, url });
  res.status(201).json({ success: true });
});

app.get('/api/subscriptions', (req, res) => {
  res.json(subscriptions);
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
```

Run the backend in development with `nodemon` for fast reloads:

```bash
npx nodemon backend/index.js --watch backend
```

### API calls from React

Use `axios` (preferred) or `fetch` to call the API. Example axios client in `frontend/src/api.js`:

```js
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 5000,
});

// Usage example
// await api.post('/subscriptions', { url: 'https://example.com/feed' });
// await api.get('/subscriptions');
```

Or use `fetch` directly in components:

```js
await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}/subscriptions`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url }),
});
```

## Port configuration

The backend API and frontend UI run on separate localhost ports. Coordinate these locations:

1. **Backend port** (Express):

   - Typical: `http://localhost:5000` (or `3000`)

2. **Frontend port** (Vite):

   - Default: `http://localhost:5173`

3. **API base URL** (frontend env):

   - Use Vite environment variable `VITE_API_BASE_URL` in `.env` or `.env.development`.
   - Example `.env`: `VITE_API_BASE_URL=http://localhost:5000/api`

4. **CORS policy** (Express):

   - Allow the frontend origin, e.g.:

   ```js
   const cors = require('cors');
   app.use(cors({ origin: 'http://localhost:5173' }));
   ```

Ensure the frontend's API base URL and the backend CORS origin align during development and CI.

## Configuration best practices

- **Frontend**: Read API URL from `import.meta.env.VITE_API_BASE_URL` and do not hardcode; support a default fallback for local dev.
- **Backend**: Read `PORT` and `FRONTEND_ORIGIN` from environment variables; fail fast if critical configuration is missing in production.
- **Dev tooling**: Use `nodemon` for backend hot reloads and Vite's dev server for frontend.
- **Testing setup**: Verify endpoints with `curl`, `HTTPie`, or `supertest` unit/integration tests before wiring UI components.

**For MVP:** Test by adding subscription URLs in the frontend and verifying they appear via `GET /api/subscriptions`.

## Future enhancements (post-MVP)

When ready to extend beyond the basic demonstration, this stack supports:

- **Database persistence**: Add Prisma ORM with SQLite for local development and optionally PostgreSQL for production. Schema-first migrations with `prisma migrate` make upgrades explicit.
- **Background jobs & scheduling**: Use `node-cron` for lightweight scheduled polling or `BullMQ` (Redis-backed) for resilient background workers and retries.
- **RSS parsing**: Use `rss-parser` npm package to parse RSS/Atom feeds into a consistent JSON shape.
- **HTML sanitization**: Use `dompurify` or server-side sanitizers before rendering feed content in the UI.
- **Website-to-feed discovery**: Use `cheerio` for server-side HTML parsing to discover `<link rel="alternate">` feed URLs.
- **Better error handling**: Add retry logic, timeouts, circuit-breaker patterns, and proper HTTP status codes.
- **Testing**: Add Jest + React Testing Library for frontend, and Jest + Supertest for backend integration tests.
- **Optimization**: Implement conditional requests (ETag/If-None-Match), caching, de-duplication of items, and pagination for large feeds.

Code snippets for common future tasks:

RSS parsing with `rss-parser`:

```js
const Parser = require('rss-parser');
const parser = new Parser();

async function fetchFeed(url) {
  const feed = await parser.parseURL(url);
  return feed.items.map(item => ({ title: item.title, link: item.link, pubDate: item.pubDate }));
}
```

Background polling with `node-cron`:

```js
const cron = require('node-cron');

cron.schedule('*/5 * * * *', async () => {
  // Poll subscriptions and fetch updates
});
```

Or use `BullMQ` for robust jobs and retries (requires Redis).

Prisma + SQLite quick example (development):

```bash
npm install prisma --save-dev
npx prisma init --datasource-provider sqlite
# edit prisma/schema.prisma and then
npx prisma migrate dev --name init
```

## Summary

Node.js + React + Vite provides a pragmatic, low-friction platform for an MVP-first RSS feed reader:

- **MVP**: In-memory subscription management (POST ` /api/subscriptions`, GET `/api/subscriptions`) with a minimal React UI.
- **Extended-MVP**: Add on-demand feed fetching using `rss-parser` and present items in the UI with manual refresh.
- **Future**: Add Prisma-backed persistence, background workers with `node-cron` or `BullMQ`, improved sanitization, and production-grade observability.

This architecture keeps the MVP scope intentionally small while offering a clear, upgradeable path to production-ready features without a full rewrite.
