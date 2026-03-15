# TaskMaster

A full-stack task management app built with React, Hono, Drizzle ORM, and SQLite.

## Tech Stack

- **Frontend:** React 18 + TypeScript + Tailwind CSS (Vite dev server)
- **Backend:** Hono + Drizzle ORM + better-sqlite3
- **Database:** SQLite (file-based, stored in `db/taskmaster.db`)

## Getting Started

### Install dependencies

```bash
npm install
cd client && npm install
cd ../server && npm install
```

### Initialize the database

```bash
npm run db:push
```

### Run in development

```bash
npm run dev
```

This starts both servers concurrently:

| Service  | URL                        |
| -------- | -------------------------- |
| Frontend | http://localhost:5173      |
| API      | http://localhost:3001      |

The Vite dev server proxies `/api` requests to the backend, so the frontend calls `/api/tasks` without needing CORS in development.

### Build for production

```bash
npm run build
```

Outputs the client bundle to `client/dist/`.

## API Endpoints

| Method | Endpoint                | Description          |
| ------ | ----------------------- | -------------------- |
| GET    | `/api/tasks`            | List tasks (optional `?status=` and `?category=` filters) |
| POST   | `/api/tasks`            | Create a task        |
| PUT    | `/api/tasks/:id`        | Update a task        |
| DELETE | `/api/tasks/:id`        | Delete a task        |
| PATCH  | `/api/tasks/:id/status` | Quick status update  |

## Seed Data

On first run, if the tasks table is empty, the server automatically inserts sample tasks so the UI isn't blank.
