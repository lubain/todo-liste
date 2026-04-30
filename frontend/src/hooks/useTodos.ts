import { useEffect } from "react";
import { CreateTodoDto, UpdateTodoDto } from "../types/todo";
import { useTodoStore } from "../stores/todoStore";

export function useTodos() {
  const todos = useTodoStore((state) => state.todos);
  const loading = useTodoStore((state) => state.loading);
  const error = useTodoStore((state) => state.error);
  const fetchTodos = useTodoStore((state) => state.fetchTodos);
  const addTodoAction = useTodoStore((state) => state.addTodo);
  const toggleTodoAction = useTodoStore((state) => state.toggleTodo);
  const updateTodoAction = useTodoStore((state) => state.updateTodo);
  const deleteTodoAction = useTodoStore((state) => state.deleteTodo);

  useEffect(() => {
    void fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (dto: CreateTodoDto) => {
    await addTodoAction(dto);
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    await toggleTodoAction(id, completed);
  };

  const updateTodo = async (id: string, dto: UpdateTodoDto) => {
    await updateTodoAction(id, dto);
  };

  const deleteTodo = async (id: string) => {
    await deleteTodoAction(id);
  };

  const stats = {
    total: todos.length,
    completed: todos.filter((todo) => todo.completed).length,
    pending: todos.filter((todo) => !todo.completed).length,
  };

  return {
    todos,
    loading,
    error,
    stats,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    refetch: fetchTodos,
  };
}
