import type { Status } from "../types/task";

export const statusLabels: Record<Status, string> = {
  pending: "Pending",
  overdue: "Overdue",
  success: "Completed",
};
