import { Priority } from "../../types/todo";
import { TodoPriorityFilter, TodoStatusFilter } from "../../hooks/useTodoBoard";

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: "#6ee7b7",
  medium: "#fbbf24",
  high: "#f87171",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Faible",
  medium: "Moyenne",
  high: "Haute",
};

export const STATUS_FILTER_OPTIONS: Array<{
  value: TodoStatusFilter;
  label: string;
}> = [
  { value: "all", label: "Toutes" },
  { value: "pending", label: "En cours" },
  { value: "completed", label: "Terminees" },
];

export const PRIORITY_FILTER_OPTIONS: Array<{
  value: TodoPriorityFilter;
  label: string;
}> = [
  { value: "all", label: "Toutes" },
  { value: "high", label: "Haute" },
  { value: "medium", label: "Moyenne" },
  { value: "low", label: "Faible" },
];
