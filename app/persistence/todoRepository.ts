import { Todo } from '@/app/types';

const STORAGE_KEY = 'todos';

export const todoRepository = {
  load(): Todo[] {
    if (typeof window === 'undefined') return [];

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    try {
      return JSON.parse(raw) as Todo[];
    } catch {
      return [];
    }
  },

  save(todos: Todo[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  },

  // clear() {
  //   if (typeof window === 'undefined') return;
  //   localStorage.removeItem(STORAGE_KEY);
  // },
};
