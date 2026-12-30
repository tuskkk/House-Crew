import type { Task } from "./task";

type EventTask = Task & {
  color: string;
};

type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  color: string;
  contrastColor: string;
  extendedProps: { task: EventTask };
};

type CalendarEventDetailFilterType =
  "cycleDetails" | "priority" | "assigneeId" | "status";

export type { EventTask, CalendarEvent, CalendarEventDetailFilterType };
