import { useEffect, useState } from "react";

import { fetchTasks, createTask, updateTask, deleteTask } from "/Users/emmanuellandukwe/Documents/Personal Projects/Typescript project/src/services/taskServiceAPI.ts";

import type { Task } from "/Users/emmanuellandukwe/Documents/Personal Projects/Typescript project/src/models/tasks.ts";


export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("low");

  useEffect(() => {
    fetchTasks().then(setTasks);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newTask = await createTask({
      title,
      description,
      priority,
    });

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
    setDescription("");
    setPriority("low");
  };

  const handleComplete = async (id: string) => {
    const updated = await updateTask(id, { completed: true });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "16px", maxWidth: "600px" }}>
      <h1>Task Manager</h1>

      {/* --------------------- FORM --------------------- */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "24px" }}>
        <div style={{ marginBottom: "12px" }}>
          <label>
            Title<br />
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>
            Description<br />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              style={{ width: "100%", padding: "8px" }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>
            Priority<br />
            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as "low" | "medium" | "high")
              }
              style={{ width: "100%", padding: "8px" }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <button
          type="submit"
          style={{
            padding: "8px 16px",
            background: "black",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </form>

      <hr />

      {/* --------------------- TASK LIST --------------------- */}
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        <ul style={{ paddingLeft: "0", listStyle: "none" }}>
          {tasks.map((t) => (
            <li
              key={t.id}
              style={{
                padding: "12px",
                border: "1px solid #ddd",
                marginBottom: "12px",
                borderRadius: "8px",
              }}
            >
              <strong>{t.title}</strong> — {t.priority}
              <br />
              {t.description && <small>{t.description}</small>}
              <br />
              Status: {t.completed ? "✔ Done" : "⏳ Pending"}

              <div style={{ marginTop: "8px" }}>
                {!t.completed && (
                  <button onClick={() => handleComplete(t.id)}>Complete</button>
                )}
                <button
                  onClick={() => handleDelete(t.id)}
                  style={{ marginLeft: "8px", color: "red" }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
