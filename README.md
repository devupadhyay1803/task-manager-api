# Task Manager API

A simple REST API for managing personal tasks, built with Node.js and Express. All data is stored in memory — no database required.

---

## Getting Started

### Prerequisites
- Node.js v14 or higher
- npm

### Install & Run

```bash
npm install
npm start
```

The server starts at **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /tasks | Create a new task |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get a task by ID |
| PUT | /tasks/:id | Update a task's title or description |
| PATCH | /tasks/:id/done | Mark a task as completed |
| DELETE | /tasks/:id | Delete a task |

### Task Object

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "pending",
  "createdAt": "2024-01-01T10:00:00.000Z"
}
```

---

## Example Requests (curl)

### Create a task
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

### Get all tasks
```bash
curl http://localhost:3000/tasks
```

### Get all tasks filtered by status
```bash
curl "http://localhost:3000/tasks?status=pending"
```

### Get all tasks sorted by creation time
```bash
curl "http://localhost:3000/tasks?sort=createdAt"
```

### Get a single task
```bash
curl http://localhost:3000/tasks/1
```

### Update a task
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries and snacks"}'
```

### Mark a task as done
```bash
curl -X PATCH http://localhost:3000/tasks/1/done
```

### Delete a task
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

---

## Error Responses

| Status | Meaning |
|--------|---------|
| 400 | Bad request — missing or invalid fields |
| 404 | Task not found |
| 405 | Method not allowed on this route |

---

## Project Structure

```
task-manager/
├── src/
│   ├── index.js          # Express app entry point
│   ├── taskStore.js      # In-memory data store & helper functions
│   └── routes/
│       └── tasks.js      # All /tasks route handlers
├── package.json
└── README.md
```
