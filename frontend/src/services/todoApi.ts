import { Todo, CreateTodoDto, UpdateTodoDto } from '../types/todo';

const BASE_URL = 'http://localhost:3000/todos';

export const todoApi = {
  getAll: async (): Promise<Todo[]> => {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  create: async (dto: CreateTodoDto): Promise<Todo> => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  update: async (id: string, dto: UpdateTodoDto): Promise<Todo> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete todo');
  },
};
