import TaskService from "./services/taskService";
import { JsonRepository } from "./repositories/jsonRepository";
import { Task } from "./models/tasks";

const repo = new JsonRepository<Task, Partial<Task>>("tasks.json");
const service = new TaskService(repo);

async function runTests() {

    console.log("\n=== Creating Task ===");
    const created = await service.createTask({
        title: "Call Memebers",
        completed: false,
        description: "Members you have not seen in church for a while",
        priority: "high"
    } as any);
    console.log("Successfully Created:", created);

    //   console.log("\n=== List After Create ===");
    //   console.log(await service.getAll());

    //   console.log("\n=== Updating Task ===");
    //   const updated = await service.updateTask("f2c49663-e2ac-436d-a1af-5f02d6b19dc8", { priority: "medium"});
    //   console.log("Updated:", updated);

    //   console.log("\n=== List After Update ===");
    //   console.log(await service.getAll());

    console.log("\n=== Deleting Task ===");
    const deleted = await service.deleteTask("34e7a0a5-9b44-4d3d-ab6a-0b1162847672");
    console.log("Deleted:", deleted);

    //   console.log("\n=== Final List ===");
    //   console.log(await service.getAll());
}

runTests();

