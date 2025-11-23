# Task Manager — TypeScript Practice Project

This is a small project built to practice **TypeScript**, the **repository pattern**, **basic APIs**, and a simple **React frontend**.

## Getting Started

### Install dependencies
```sh
npm install
```

### Start the backend API
```sh
npm run dev
```
The API will run at:
```
http://localhost:3000
```

### Run tests
```sh
npm test
```

## Project Structure
```
src/
  models/         # Task interface
  repositories/   # Repository<T> and JsonRepository<T>
  services/       # TaskService (business logic)
  api/            # server.ts (API routes)
  cli/            # manual testing scripts
frontend/
  react-app/      # React UI
tasks.json        # Local JSON storage
```

## Task Model
```ts
export interface Task {
  id: string;
  title: string;
  description?: string;
  priority?: "low" | "medium" | "high";
  completed: boolean;
  createdAt: string;
}
```

## API Endpoints

| Method | Route      | Description   |
|--------|------------|---------------|
| GET    | /tasks     | Get all tasks |
| POST   | /tasks     | Create task   |
| PATCH  | /tasks/:id | Update task   |

## Tests

Tests cover:
- creating a task
- updating a task
- deleting a task

Run tests:
```sh
npm test
```

## Purpose

This project is intended to help practice:
- TypeScript fundamentals
- Interfaces, generics, and types
- Repository pattern
- Separation of concerns
- Unit testing with Vitest
- Building a minimal API
- Connecting React to a TypeScript backend


# Typescript-project
