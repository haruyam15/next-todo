// 할 일 서비스
import { Todo } from '@/app/types';
import { v1 as uuidv1 } from 'uuid';

export const todoServise = {
  create(text: string): Todo | null {
    if (text.trim() === '') return null;

    return {
      id: uuidv1(),
      value: text,
      isChecked: false,
    };
  },

  toggle(todos: Todo[], id: string): Todo[] {
    return todos.map((todo) =>
      todo.id === id ? { ...todo, isChecked: !todo.isChecked } : todo,
    );
  },

  remove(todos: Todo[], id: string): Todo[] {
    return todos.filter((todo) => todo.id !== id);
  },

  removeDone(todos: Todo[]): Todo[] {
    return todos.filter((todo) => !todo.isChecked);
  },

  countActive(todos: Todo[]): number {
    return todos.filter((todo) => !todo.isChecked).length;
  },
};
