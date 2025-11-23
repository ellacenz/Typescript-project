import { describe, it, expect, beforeEach } from "vitest";
import { JsonRepository } from "../src/repositories/jsonRepository";
import { Task } from "../src/models/tasks";
import fs from "fs/promises";

const TEST_FILE = "tests/tasks.test.json";

beforeEach(async () => {
  // Reset file before each test
  await fs.writeFile(TEST_FILE, "[]");
});

describe("JsonRepository<Task>", () => {
  it("create returns a Task", async () => {
    const repo = new JsonRepository<Task, Partial<Task>>(TEST_FILE);
    const task = await repo.create({ title: "Test task", completed: false, createdAt: new Date().toISOString() });
    
    expect(task.id).toBeDefined();
    expect(task.title).toBe("Test task");
    expect(task.completed).toBe(false);
  });

  it("update changes fields", async () => {
    const repo = new JsonRepository<Task, Partial<Task>>(TEST_FILE);
    const task = await repo.create({ title: "Old title", completed: false, createdAt: new Date().toISOString() });

    const updated = await repo.update(task.id, { title: "New title", completed: true });
    expect(updated).not.toBeNull();
    expect(updated?.title).toBe("New title");
    expect(updated?.completed).toBe(true);
  });

  it("delete removes item", async () => {
    const repo = new JsonRepository<Task, Partial<Task>>(TEST_FILE);
    const task = await repo.create({ title: "Task to delete", completed: false, createdAt: new Date().toISOString() });

    const result = await repo.delete(task.id);
    expect(result.success).toBe(true);

    const all = await repo.getAll();
    expect(all).toHaveLength(0);
  });
});
