import { create } from "zustand";
import { createTaskSlice, TaskSlice } from "./slices/taskSlice";

export const useTaskStore = create<TaskSlice>()((...a) => ({
  ...createTaskSlice(...a),
}));