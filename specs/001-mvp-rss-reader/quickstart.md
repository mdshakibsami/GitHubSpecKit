# quickstart.md

Local quickstart (development):

1. Backend

```bash
cd backend
npm install
npm run dev   # starts Express server on $PORT (default 3001)
```

2. Frontend

```bash
cd frontend
npm install
npm run dev   # starts Vite dev server (default http://localhost:5173)
```

Notes:
- Ensure `PORT` and `FRONTEND_ORIGIN` environment variables are configured if you change defaults. By default frontend runs on `http://localhost:5173` and backend on `http://localhost:3001`.
- The MVP stores subscriptions in-memory; restarting the backend clears subscriptions.
