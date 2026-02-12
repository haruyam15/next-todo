// 필터링 규칙
import { Filter, Todo } from '@/app/types';

export function filterTodos(todos: Todo[], filter: Filter) {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.isChecked);
    case 'done':
      return todos.filter((todo) => todo.isChecked);
    default:
      return todos;
  }
}
