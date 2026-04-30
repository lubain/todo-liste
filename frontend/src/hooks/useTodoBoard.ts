import { useState } from "react";
import { useTodos } from "./useTodos";
import { Priority } from "../types/todo";

export type TodoStatusFilter = "all" | "pending" | "completed";
export type TodoPriorityFilter = Priority | "all";

export function useTodoBoard() {
  const {
    todos,
    loading,
    error,
    stats,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
  } = useTodos();
  const [statusFilter, setStatusFilter] = useState<TodoStatusFilter>("all");
  const [priorityFilter, setPriorityFilter] =
    useState<TodoPriorityFilter>("all");

  const filteredTodos = todos
    .filter((todo) => {
      if (statusFilter === "pending") {
        return !todo.completed;
      }

      if (statusFilter === "completed") {
        return todo.completed;
      }

      return true;
    })
    .filter((todo) =>
      priorityFilter === "all" ? true : todo.priority === priorityFilter
    );

  const progress =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const createTodo = async (
    title: string,
    description: string,
    priority: Priority
  ) => {
    await addTodo({ title, description: description || undefined, priority });
  };

  const editTodo = async (
    id: string,
    title: string,
    description: string,
    priority: Priority
  ) => {
    await updateTodo(id, {
      title,
      description: description || undefined,
      priority,
    });
  };

  return {
    todos: filteredTodos,
    loading,
    error,
    stats,
    progress,
    statusFilter,
    priorityFilter,
    setStatusFilter,
    setPriorityFilter,
    createTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
  };
}
