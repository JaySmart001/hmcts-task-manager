# HMCTS Task Manager - Backend API

A RESTful API for managing caseworker tasks, built with Node.js, Express, and SQLite.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)

### Installation

```bash
cd backend
npm install
```

### Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The API will start on `http://localhost:4000`.

### Running Tests

```bash
npm test
```

Tests use an in-memory SQLite database so they run fast and don't affect your data.

---

## API Endpoints

### Health Check

| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| GET    | `/api/health`  | Returns server status |

### Tasks

| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| POST   | `/api/tasks`              | Create a new task        |
| GET    | `/api/tasks`              | Retrieve all tasks       |
| GET    | `/api/tasks/:id`          | Retrieve a task by ID    |
| PUT    | `/api/tasks/:id`          | Update a task            |
| PATCH  | `/api/tasks/:id/status`   | Update task status only  |
| DELETE | `/api/tasks/:id`          | Delete a task            |

---

### POST `/api/tasks`

Create a new task.

**Request Body:**

```json
{
  "title": "Review case file 12345",
  "description": "Review all documents submitted for case 12345",
  "status": "TODO",
  "due_date": "2026-04-15T10:00:00.000Z"
}
```

| Field         | Type   | Required | Notes                                    |
|---------------|--------|----------|------------------------------------------|
| `title`       | string | Yes      | Max 200 characters                       |
| `description` | string | No       | Max 2000 characters                      |
| `status`      | string | No       | `TODO` (default), `IN_PROGRESS`, or `DONE` |
| `due_date`    | string | Yes      | ISO 8601 date format                     |

**Response:** `201 Created`

```json
{
  "id": "a1b2c3d4-...",
  "title": "Review case file 12345",
  "description": "Review all documents submitted for case 12345",
  "status": "TODO",
  "due_date": "2026-04-15T10:00:00.000Z",
  "created_at": "2026-03-31T12:00:00.000Z",
  "updated_at": "2026-03-31T12:00:00.000Z"
}
```

### GET `/api/tasks`

Returns an array of all tasks, sorted by due date.

**Response:** `200 OK` — array of task objects.

### GET `/api/tasks/:id`

Returns a single task.

**Response:** `200 OK` or `404 Not Found`.

### PUT `/api/tasks/:id`

Update one or more fields on a task.

**Request Body:** Any combination of `title`, `description`, `status`, `due_date`.

**Response:** `200 OK` with the updated task.

### PATCH `/api/tasks/:id/status`

Update only the status of a task.

**Request Body:**

```json
{
  "status": "IN_PROGRESS"
}
```

**Response:** `200 OK` with the updated task.

### DELETE `/api/tasks/:id`

Delete a task.

**Response:** `204 No Content` or `404 Not Found`.

---

## Validation & Error Handling

All validation errors return `400 Bad Request` with details:

```json
{
  "error": "Validation failed",
  "details": [
    { "field": "title", "message": "Title is required" }
  ]
}
```

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** SQLite (via better-sqlite3)
- **Validation:** express-validator
- **Testing:** Jest + Supertest
