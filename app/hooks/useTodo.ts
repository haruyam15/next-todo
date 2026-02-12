// 상태 관리 (프레젠테이션 ↔ 비즈니스 연결)
'use client';

import { todoServise } from '@/app/business/todoServise';
import { todoRepository } from '@/app/persistence/todoRepository';
import { Todo } from '@/app/types';
import { useEffect, useState } from 'react';

export function useTodo() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    return todoRepository.load();
  });

  useEffect(() => {
    todoRepository.save(todos);
  }, [todos]);

  return {
    todos,

    addTodo(text: string) {
      const todo = todoServise.create(text);
      if (!todo) return;
      setTodos((prev) => [...prev, todo]);
    },

    toggleTodo(id: string) {
      setTodos((prev) => todoServise.toggle(prev, id));
    },

    deleteTodo(id: string) {
      setTodos((prev) => todoServise.remove(prev, id));
    },

    deleteDone() {
      setTodos((prev) => todoServise.removeDone(prev));
    },
  };
}
