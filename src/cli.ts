import type { Task } from "./models/tasks";
import TaskService from "./services/taskService";
import { JsonRepository } from "./repositories/jsonRepository";

const [,, cmd, ...args] = process.argv;
const repo = new JsonRepository<Task, Partial<Task>>("tasks.json");
const svc = new TaskService(repo);


if (cmd === "add") {
  const title = args.join(" ");
  svc.createTask({title: title}).then(t => console.log("Added:", t));
} else if (cmd === "list") {
  svc.getAll().then(console.log);
}
