import { useState, useEffect, useCallback } from "react";
import { Todo, CreateTodoDto, UpdateTodoDto } from "../types/todo";
import { todoApi } from "../services/todoApi";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoApi.getAll();
      setTodos(data);
    } catch (e) {
      setError("Impossible de charger les tâches. Le serveur est-il démarré ?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (dto: CreateTodoDto) => {
    const newTodo = await todoApi.create(dto);
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    const updated = await todoApi.update(id, { completed });
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const updateTodo = async (id: string, dto: UpdateTodoDto) => {
    const updated = await todoApi.update(id, dto);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const deleteTodo = async (id: string) => {
    await todoApi.delete(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.filter((t) => !t.completed).length,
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
