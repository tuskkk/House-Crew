import { create } from "zustand";
import { mockCalendarEvents } from "../data/mockCalendarEvents"; // Mock data for initial state
import { categories } from "../data/mockTasks"; // Mock data for initial state
import type { CalendarEvent } from "../types/calendar";
import type { TaskCategoryData } from "../types/category";
import type { Cycle, Priority, Status } from "../types/task";

interface CalendarState {
  eventsList: CalendarEvent[];
  categoriesList: TaskCategoryData[];
  updateEvent: (updatedEvent: CalendarEvent) => void;
  categoryFiltersChosen: string[];
  cycleFiltersChosen: Cycle[];
  priorityFiltersChosen: Priority[];
  assigneeFiltersChosen: string[];
  statusFiltersChosen: Status[];
  setCategoryFilters: (filters: string[]) => void;
  setCycleFilters: (filters: Cycle[]) => void;
  setPriorityFilters: (filters: Priority[]) => void;
  setAssigneeFilters: (filters: string[]) => void;
  setStatusFilters: (filters: Status[]) => void;
}

export const useCalendar = create<CalendarState>((set) => ({
  eventsList: mockCalendarEvents, // Initialize with mock data
  categoriesList: categories, // Initialize with mock data
  updateEvent: (updatedEvent: CalendarEvent) =>
    set((state) => ({
      eventsList: state.eventsList.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event,
      ),
    })),
  categoryFiltersChosen: [],
  setCategoryFilters: (filters: string[]) =>
    set({ categoryFiltersChosen: filters }),
  cycleFiltersChosen: [],
  priorityFiltersChosen: [],
  assigneeFiltersChosen: [],
  statusFiltersChosen: [],
  dateFiltersChosen: { from: null, to: null },
  setCycleFilters: (filters: Cycle[]) => set({ cycleFiltersChosen: filters }),
  setPriorityFilters: (filters: Priority[]) =>
    set({ priorityFiltersChosen: filters }),
  setAssigneeFilters: (filters: string[]) =>
    set({ assigneeFiltersChosen: filters }),
  setStatusFilters: (filters: Status[]) =>
    set({ statusFiltersChosen: filters }),
}));
