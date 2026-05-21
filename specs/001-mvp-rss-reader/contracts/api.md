# API Contract: Subscriptions

Endpoint: `GET /api/subscriptions`

- Response: `200 OK`
- Body: JSON array of Subscription objects

Example response:

```json
[ { "id": "1", "url": "https://example.com/feed", "addedAt": "2026-05-21T12:00:00Z" } ]
```

Endpoint: `POST /api/subscriptions`

- Request: `application/json` body `{ "url": "https://example.com/feed" }`
- Response: `201 Created`
- Body: Newly created Subscription object or full list (implementation may return either; prefer returning the created object)

Example request:

```json
{ "url": "https://devblogs.microsoft.com/dotnet/feed/" }
```

Example response (created object):

```json
{ "id": "2", "url": "https://devblogs.microsoft.com/dotnet/feed/", "addedAt": "2026-05-21T12:05:00Z" }
```

Notes:
- No validation or deduplication performed in MVP. Server should reject empty `url` values (400 Bad Request) to satisfy edge-case behavior in the spec.
- CORS must be enabled for the frontend origin during local development.
