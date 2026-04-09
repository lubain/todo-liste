import { Todo, CreateTodoDto, UpdateTodoDto } from '../types/todo';

const BASE_URL = 'http://localhost:3000/todos';

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const todoApi = {
  getAll: async (): Promise<Todo[]> => {
    const res = await fetch(BASE_URL, { headers: authHeaders() });
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  create: async (dto: CreateTodoDto): Promise<Todo> => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(dto),
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  update: async (id: string, dto: UpdateTodoDto): Promise<Todo> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(dto),
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error('Failed to delete todo');
  },
};
