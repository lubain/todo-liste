import { create } from "zustand";
import { todoApi } from "../services/todoApi";
import { CreateTodoDto, Todo, UpdateTodoDto } from "../types/todo";

interface TodoStoreState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  initialized: boolean;
  fetching: boolean;
  fetchTodos: () => Promise<void>;
  addTodo: (dto: CreateTodoDto) => Promise<void>;
  toggleTodo: (id: string, completed: boolean) => Promise<void>;
  updateTodo: (id: string, dto: UpdateTodoDto) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clear: () => void;
}

const TODO_LOADING_ERROR =
  "Impossible de charger les taches. Le serveur est-il demarre ?";

export const useTodoStore = create<TodoStoreState>((set, get) => ({
  todos: [],
  loading: true,
  error: null,
  initialized: false,
  fetching: false,
  fetchTodos: async () => {
    if (get().initialized || get().fetching) {
      return;
    }

    try {
      set({ loading: true, error: null, fetching: true });
      const todos = await todoApi.getAll();
      set({
        todos,
        loading: false,
        error: null,
        initialized: true,
        fetching: false,
      });
    } catch {
      set({
        loading: false,
        error: TODO_LOADING_ERROR,
        initialized: true,
        fetching: false,
      });
    }
  },
  addTodo: async (dto) => {
    const todo = await todoApi.create(dto);
    set((state) => ({ todos: [todo, ...state.todos] }));
  },
  toggleTodo: async (id, completed) => {
    const updatedTodo = await todoApi.update(id, { completed });
    set((state) => ({
      todos: state.todos.map((todo) => (todo.id === id ? updatedTodo : todo)),
    }));
  },
  updateTodo: async (id, dto) => {
    const updatedTodo = await todoApi.update(id, dto);
    set((state) => ({
      todos: state.todos.map((todo) => (todo.id === id ? updatedTodo : todo)),
    }));
  },
  deleteTodo: async (id) => {
    await todoApi.delete(id);
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }));
  },
  clear: () => {
    set({
      todos: [],
      loading: false,
      error: null,
      initialized: false,
      fetching: false,
    });
  },
}));
