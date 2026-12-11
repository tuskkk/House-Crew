import { create } from "zustand";
import { mockCalendarEvents } from "../data/mockCalendarEvents"; // Mock data for initial state
import type { CalendarEvent } from "../types/calendar";

interface CalendarState {
  eventsList: CalendarEvent[];
  updateEvent: (updatedEvent: CalendarEvent) => void;
}

export const useCalendar = create<CalendarState>((set) => ({
  eventsList: mockCalendarEvents, // Initialize with mock data
  updateEvent: (updatedEvent: CalendarEvent) =>
    set((state) => ({
      eventsList: state.eventsList.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event,
      ),
    })),
}));
