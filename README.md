# Task Manager API

A secure RESTful API for managing personal tasks, featuring JWT-based authentication, full CRUD operations, and PostgreSQL integration via Knex.js.

![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Knex](https://img.shields.io/badge/Knex.js-3.x-D26B38?style=for-the-badge)
![JWT](https://img.shields.io/badge/Auth-JWT-black?style=for-the-badge&logo=jsonwebtokens)
![Status](https://img.shields.io/badge/status-active-brightgreen?style=for-the-badge)

## Overview

This API allows users to register, log in, and manage their own tasks securely. Every task is scoped to the authenticated user via JWT — no user can view or modify another user's data.

## Features

- 🔐 User registration & login with hashed passwords (bcrypt)
- 🔑 JWT-based authentication on all task routes
- ✅ Full CRUD for tasks (Create, Read, Update, Delete)
- 🗄️ PostgreSQL database with Knex.js query builder
- 📦 Clean MVC-style folder structure (routes / controllers / middleware)
- 🛡️ User-scoped data — tasks are tied to the logged-in user only

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | PostgreSQL |
| Query Builder | Knex.js |
| Auth | JSON Web Tokens (JWT) + bcrypt |
| Testing | Postman |

## Project Structure

task-manager-api/
├── server.js
├── knexfile.js
├── .env.example
├── db/
│   ├── knex.js
│   └── migrations/
├── routes/
│   ├── auth.routes.js
│   └── task.routes.js
├── controllers/
│   ├── auth.controller.js
│   └── task.controller.js
└── middleware/
└── auth.middleware.js

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)

### Installation

1. Clone the repo
```bash
git clone https://github.com/sheikhsaraahmed/task-manager-api.git
cd task-manager-api
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root:
```env
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=task_manager_db
JWT_SECRET=your_jwt_secret
PORT=5000
```

4. Create the database
```bash
psql -U postgres
CREATE DATABASE task_manager_db;
\q
```

5. Run migrations
```bash
npx knex migrate:latest
```

6. Start the server
```bash
npm run dev
```

Server runs at `http://localhost:5000`

## API Endpoints

### Auth

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Log in and receive a JWT | No |

**Register — Request Body**
```json
{
  "name": "Sara",
  "email": "sara@test.com",
  "password": "test1234"
}
```

**Login — Request Body**
```json
{
  "email": "sara@test.com",
  "password": "test1234"
}
```

**Login — Response**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Tasks
*(All routes below require a `Bearer <token>` in the `Authorization` header)*

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks for the logged-in user |
| GET | `/api/tasks/:id` | Get a single task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

**Create Task — Request Body**
```json
{
  "title": "Finish internship project",
  "description": "Build REST API with JWT auth",
  "status": "pending",
  "due_date": "2026-07-15"
}
```

## Database Schema

**users**
| Column | Type |
|---|---|
| id | increments (PK) |
| name | string |
| email | string (unique) |
| password | string (hashed) |
| created_at / updated_at | timestamps |

**tasks**
| Column | Type |
|---|---|
| id | increments (PK) |
| title | string |
| description | text |
| status | enum (`pending`, `in-progress`, `completed`) |
| due_date | date |
| user_id | integer (FK → users.id, `ON DELETE CASCADE`) |
| created_at / updated_at | timestamps |

## Testing

This API was tested end-to-end using **Postman** — covering registration, login, and all task CRUD operations with JWT-protected routes.

## Author

**Sara Ahmed**
[GitHub](https://github.com/sheikhsaraahmed)

## License

ISC