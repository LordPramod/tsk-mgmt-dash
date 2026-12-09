export const STATUS_DROPDOWN = [
  { label: "Done", value: "done" },
  { label: "In Progress", value: "in_progress" },
  { label: "To Do", value: "todo" },
];
export const PRIORITY_DROPDOWN = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];
export const statusColors: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  todo: { bg: "#F1F5F9", color: "#334155", label: "To do" },
  in_progress: { bg: "#E0E7FF", color: "#3730A3", label: "In progress" },
  done: { bg: "#DCFCE7", color: "#166534", label: "Done" },
};

export const priorityColors: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  low: { bg: "#F1F5F9", color: "#334155", label: "Low" },
  medium: { bg: "#FEF3C7", color: "#92400E", label: "Medium" },
  high: { bg: "#FEE2E2", color: "#991B1B", label: "High" },
};

export const STATUS_OPTIONS = [
  { value: "todo", label: "To do" },
  { value: "in_progress", label: "In progress" },
  { value: "done", label: "Done" },
];

export const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export const SORT_OPTIONS = [
  { value: "dueDate:asc", label: "Due date (earliest)" },
  { value: "dueDate:desc", label: "Due date (latest)" },
  { value: "createdAt:desc", label: "Newest first" },
  { value: "createdAt:asc", label: "Oldest first" },
];
