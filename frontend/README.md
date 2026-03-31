# HMCTS Task Manager - Frontend

A React application for managing caseworker tasks, communicating with the backend API.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Backend API running on `http://localhost:4000`

### Installation

```bash
cd frontend
npm install
```

### Running

```bash
npm start
```

Opens at `http://localhost:3000`. The proxy in `package.json` forwards API requests to `localhost:4000`.

## Features

- **Create tasks** with title, description, status, and due date
- **View all tasks** in a clean card-based interface
- **Filter tasks** by status (All / To Do / In Progress / Done)
- **Update task status** with one click (Start / Complete / Reopen)
- **Edit tasks** — modify any field
- **Delete tasks** with confirmation prompt
- **Overdue detection** — tasks past their due date are flagged
- **Responsive design** — works on desktop and mobile

## Tech Stack

- React 18
- CSS (no external UI library)
