# Backend API

REST API for the task manager. Built with Express and SQLite.

## Setup

```bash
cd backend
npm install
npm run dev
```

Runs on port 4000. Use `npm start` for production.

## Tests

```bash
npm test
```

Tests run against an in-memory database so they won't touch your actual data.

## Endpoints

There's a health check at `GET /api/health` that just returns `{ status: "ok" }`.

Everything else is under `/api/tasks`:

**Create a task** — `POST /api/tasks`

Send a JSON body with `title` (required, max 200 chars), `description` (optional), `status` (defaults to TODO, can be TODO/IN_PROGRESS/DONE), and `due_date` (required, ISO 8601 format). Returns the created task with a generated id, created_at and updated_at.

**Get all tasks** — `GET /api/tasks`

Returns all tasks sorted by due date.

**Get one task** — `GET /api/tasks/:id`

Returns 200 with the task or 404 if it doesn't exist.

**Update a task** — `PUT /api/tasks/:id`

Send whichever fields you want to change (title, description, status, due_date). Returns the updated task.

**Update status only** — `PATCH /api/tasks/:id/status`

Send `{ "status": "IN_PROGRESS" }` or whatever status you want. Handy if you just need to move a task along without touching the other fields.

**Delete a task** — `DELETE /api/tasks/:id`

Returns 204 if deleted, 404 if not found.

## Validation

If you send bad data the API returns 400 with an error like:

```json
{
  "error": "Validation failed",
  "details": [{ "field": "title", "message": "Title is required" }]
}
```

## Tech

Express, sql.js (SQLite), express-validator, Jest + Supertest for tests.
