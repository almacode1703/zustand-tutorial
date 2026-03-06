"use client";

import { useTaskStore } from "../stores/taskStore";
import { useShallow } from "zustand/react/shallow";

export default function Home() {
  const { tasks, addTask, removeTask, toggleTask } = useTaskStore(
    useShallow((state) => ({
      tasks: state.tasks,
      addTask: state.addTask,
      removeTask: state.removeTask,
      toggleTask: state.toggleTask,
    }))
  );

  return (
    <main style={{ padding: "40px" }}>
      <h1>Zustand Task Manager</h1>

      <button onClick={() => addTask("Learn Zustand")}>
        Add Task
      </button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginTop: "10px" }}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            <span style={{ marginLeft: "8px", marginRight: "10px" }}>
              {task.title}
            </span>

            <button onClick={() => removeTask(task.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}