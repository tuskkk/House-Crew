import { create } from "zustand";
import type { TaskCategoryData } from "../types/category";
import type { Cycle, Task, Priority, DateFiltersType } from "../types/task";
import { categories, mockTasks } from "../data/mockTasks"; // Mock data for initial state

interface TasksState {
  categoriesList: TaskCategoryData[];
  tasksList: Task[];
  activeCategory: TaskCategoryData | null;
  setActiveCategory: (category: TaskCategoryData | null) => void;
  activeTask: Task | null;
  /* save for the moment when tasksList or categories will be taken from API: setCategories: (categories: TaskCategoryData[]) => void;*/
  setActiveTask: (task: Task | null) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  addCategory: (category: TaskCategoryData) => void;
  updateCategory: (category: TaskCategoryData) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFiltersChosen: string[];
  cycleFiltersChosen: Cycle[];
  priorityFiltersChosen: Priority[];
  assigneeFiltersChosen: string[];
  dateFiltersChosen: DateFiltersType;
  setCycleFilters: (filters: Cycle[]) => void;
  setCategoryFilters: (filters: string[]) => void;
  setPriorityFilters: (filters: Priority[]) => void;
  setAssigneeFilters: (filters: string[]) => void;
  setDateFilters: (filters: { from: string | null; to: string | null }) => void;
}

export const useTasks = create<TasksState>((set) => ({
  categoriesList: categories, // Initialize with mock data
  tasksList: mockTasks, // Initialize with mock data
  activeCategory: null,
  setActiveCategory: (category: TaskCategoryData | null) =>
    set({ activeCategory: category }),
  /* save for the moment when tasksList or categories will be taken from API:setCategories: (categories: TaskCategoryData[]) =>
    set({ categoriesList: categories }), */
  activeTask: null,
  setActiveTask: (task: Task | null) => set({ activeTask: task }),
  addTask: (task: Task) =>
    set((state) => ({
      tasksList: [...state.tasksList, task],
      categoriesList: state.categoriesList.map((category) =>
        category.id === task.category.id
          ? {
              ...category,
              tasks: [...category.tasks, task],
            }
          : category,
      ),
    })),
  updateTask: (updatedTask: Task) =>
    set((state) => ({
      tasksList: state.tasksList.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
      categoriesList: state.categoriesList.map((category) =>
        category.id === updatedTask.category.id
          ? {
              ...category,
              tasks: category.tasks.map((task) =>
                task.id === updatedTask.id
                  ? {
                      ...task,
                      name: updatedTask.name,
                      category: updatedTask.category,
                    }
                  : task,
              ),
            }
          : category,
      ),
    })),
  addCategory: (category: TaskCategoryData) =>
    set((state) => ({
      categoriesList: [...state.categoriesList, category],
    })),
  updateCategory: (updatedCategory: TaskCategoryData) =>
    set((state) => ({
      categoriesList: state.categoriesList.map((category) =>
        category.id === updatedCategory.id ? updatedCategory : category,
      ),
    })),
  searchQuery: "",
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  categoryFiltersChosen: [],
  setCategoryFilters: (filters: string[]) =>
    set({ categoryFiltersChosen: filters }),
  cycleFiltersChosen: [],
  priorityFiltersChosen: [],
  assigneeFiltersChosen: [],
  dateFiltersChosen: { from: null, to: null },
  setCycleFilters: (filters: Cycle[]) => set({ cycleFiltersChosen: filters }),
  setPriorityFilters: (filters: Priority[]) =>
    set({ priorityFiltersChosen: filters }),
  setAssigneeFilters: (filters: string[]) =>
    set({ assigneeFiltersChosen: filters }),
  setDateFilters: (filters: { from: string | null; to: string | null }) =>
    set({ dateFiltersChosen: filters }),
}));
