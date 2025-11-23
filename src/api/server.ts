import express, { Request, Response } from "express";
import { Task } from "../models/tasks";
import TaskService from "../services/taskService";
import { JsonRepository } from "../repositories/jsonRepository";

// Use a JSON file repository for tasks
const repo = new JsonRepository<Task, Partial<Task>>("tasks.json");
const taskService = new TaskService(repo);

const app = express();
app.use(express.json()); // parse JSON bodies

const PORT = 3000;

// ------------------ ROUTES ------------------

// GET /tasks
app.get("/tasks", async (_req: Request, res: Response) => {
  const tasks = await taskService.getAll();
  res.json(tasks);
});

// POST /tasks
app.post("/tasks", async (req: Request, res: Response) => {
  try {
    const { title, description, priority } = req.body;
    const task = await taskService.createTask({ title, description, priority });
    res.status(201).json(task);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /tasks/:id
app.patch("/tasks/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Task id is required" });
    }
    const updated = await taskService.updateTask(id, req.body);
    if (!updated) return res.status(404).json({ error: "Task not found" });
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
