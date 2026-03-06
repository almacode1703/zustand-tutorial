import { useTaskStore } from "../stores/taskStore";

export function addTaskExternally(task: string) {
  const state = useTaskStore.getState();

  useTaskStore.setState({
    tasks: [...state.tasks, { id: crypto.randomUUID(), title: task, completed: false }],
  });
}