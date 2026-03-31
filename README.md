# HMCTS Case Task Manager

A full-stack task management system built for the HMCTS Developer Technical Test. Caseworkers can create, view, update, and delete tasks through a clean web interface backed by a RESTful API.

## Architecture

```
hmcts-task-manager/
├── backend/          # Node.js + Express API with SQLite
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/     # Validation rules
│   │   ├── models/         # Data access layer
│   │   ├── routes/         # API route definitions
│   │   ├── app.js          # Express app configuration
│   │   ├── database.js     # SQLite database setup
│   │   └── server.js       # Entry point
│   └── tests/              # Jest + Supertest unit tests
├── frontend/         # React single-page application
│   └── src/
│       ├── components/     # TaskForm, TaskCard
│       └── services/       # API client
└── README.md
```

## Quick Start

### 1. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:4000`.

### 2. Start the frontend

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000` and proxies API requests to the backend.

### 3. Run tests

```bash
cd backend
npm test
```

22 unit tests cover all CRUD operations, validation rules, and error handling.

## API Documentation

Full endpoint documentation is in [backend/README.md](./backend/README.md).

| Method | Endpoint                | Description            |
|--------|-------------------------|------------------------|
| POST   | `/api/tasks`            | Create a new task      |
| GET    | `/api/tasks`            | Retrieve all tasks     |
| GET    | `/api/tasks/:id`        | Retrieve a task by ID  |
| PUT    | `/api/tasks/:id`        | Update a task          |
| PATCH  | `/api/tasks/:id/status` | Update task status     |
| DELETE | `/api/tasks/:id`        | Delete a task          |

## Tech Stack

- **Backend:** Node.js, Express, SQLite (sql.js), express-validator
- **Frontend:** React 18, CSS
- **Testing:** Jest, Supertest (22 passing tests with coverage)
- **Other:** UUID for IDs, ISO 8601 dates, input validation, error handling

## Design Decisions

- **SQLite** was chosen for simplicity — no external database server needed. The `sql.js` library is a pure JavaScript build so it runs anywhere Node.js does.
- **Separated app.js from server.js** so the Express app can be imported directly in tests without starting a server.
- **RESTful conventions** — proper HTTP methods, status codes (201 for creation, 204 for deletion, 400 for validation, 404 for missing resources).
- **Validation** is handled at the middleware layer using express-validator, keeping controllers clean.
- **Responsive CSS** with GOV.UK-inspired design language (colour palette, typography) to suit the HMCTS context.

## Author

Ajovwokeoghene Anuta
