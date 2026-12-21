import type { TaskCategoryItem } from "./category";

type TaskPersonDetails = {
  id: string;
  name: string;
  email: string;
  startDate: string;
};

export const cycleOptions = [
  "daily",
  "weekly",
  "fortnightly",
  "monthly",
  "quarterly",
  "yearly",
] as const;
export const priorityOptions = ["low", "medium", "high"] as const;
export const statusOptions = ["pending", "overdue", "success"] as const;

type Cycle = (typeof cycleOptions)[number];
type Priority = (typeof priorityOptions)[number];
type Status = (typeof statusOptions)[number];

type TimePeriodValues = {
  day?: number;
  week?: number;
  month?: number;
  year?: number;
};

type StatisticsData = {
  general: number | string;
  byTime: TimePeriodValues;
};

type TaskStatisticsDetails = {
  count: StatisticsData;
  completionPercentage: StatisticsData;
};

type TaskDetails = {
  cycleDetails?: Cycle | null;
  dueDate: string | null;
  priority: Priority | null;
  assigneeId?: string;
  statisticsDetails: TaskStatisticsDetails;
  status: Status;
};

type Task = TaskCategoryItem & {
  details: TaskDetails;
};

type ModalType =
  "addCategory" | "editCategory" | "addTask" | "editTask" | "deleteTask" | null;

type TaskDetailFilterType = "cycleDetails" | "priority" | "assigneeId";

type TaskSuccessData = {
  isSuccessShown: boolean;
  taskName: string | null;
};

type DateFiltersType = { from: string | null; to: string | null };

export type {
  TaskPersonDetails,
  Cycle,
  Priority,
  Status,
  Task,
  TaskDetails,
  ModalType,
  TaskDetailFilterType,
  TaskSuccessData,
  DateFiltersType,
};
