import type { Task, TaskInput } from "../models/tasks";
import { v4 as uuid } from "uuid";
import { Repository } from "../repositories/repository";
import { Result } from '../models/tasks';


export default class TaskService {
  constructor(private repo: Repository<Task, TaskInput>) {}

  async getAll(): Promise<Task[]> {
    const data = await this.repo.getAll();
    return data as Task[];
  };

  async createTask(taskDetails: Omit<Task, "id" | "createdAt" | "completed">) {
    const task: Task = {
        id: uuid(),
        title: (taskDetails as any).title ?? "Untitled Task",
        description: taskDetails.description ?? "No description",
        priority: taskDetails.priority ?? "low",
        completed: false,
        createdAt: new Date().toISOString()
    };
    return this.repo.create(task);
};

async updateTask(this: any, id:string, updates: Partial<Task>): Promise<Task | null> {
    const updated = await this.repo.update(id, updates);
    if (!updated) throw new Error("Task not found");
    return updated;
};

async deleteTask(this: any, id: string): Promise<Result<Task[]>> {
    return this.repo.delete(id);
}
}

