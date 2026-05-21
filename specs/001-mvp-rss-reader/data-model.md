# data-model.md

Entity: `Subscription`

- `id`: string (UUID or timestamp-based id) — primary identifier for the subscription (generated server-side)
- `url`: string — the feed URL as entered by the user (stored as-is; no validation for MVP)
- `addedAt`: ISO-8601 timestamp string — when the subscription was added (used for ordering)

Notes:
- Subscriptions are stored in an in-memory array on the backend for MVP. Ordering is insertion order (chronological by `addedAt`).
- No deduplication or validation is applied at MVP scope.
