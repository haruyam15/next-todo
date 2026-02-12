'use client';
import TodoFooter from '@/app/components/TodoFooter';
import TodoItem from '@/app/components/TodoItem';
import { useRef, useState } from 'react';
import { Filter } from '@/app/types';
import { useTodo } from '@/app/hooks/useTodo';
import { filterTodos } from '@/app/business/filterTodos';

function Home() {
  const { addTodo, deleteDone, deleteTodo, toggleTodo, todos } = useTodo();
  const todoRef = useRef<HTMLInputElement>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const filteredTodoList = filterTodos(todos, filter);

  const counter = todos?.filter((todo) => !todo.isChecked).length || 0;

  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (todoRef.current === null) return;
    if (e.key === 'Enter') {
      addTodo(todoRef.current.value);
      todoRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center max-w-5xl gap-10 py-20 mx-auto">
      <h1 className="text-4xl font-bold">Todo</h1>

      <div className="flex w-[500px] flex-col">
        <input
          ref={todoRef}
          onKeyUp={handleKeyUp}
          placeholder="할 일을 입력하세요"
          className="px-3 py-5 border outline-none focus:border-green-500"
        />

        {filteredTodoList && (
          <ul className="mt-4">
            {filteredTodoList.map((todo) => (
              <TodoItem
                key={todo.id}
                {...todo}
                deleteTodo={() => deleteTodo(todo.id)}
                handleCheck={() => toggleTodo(todo.id)}
              />
            ))}
          </ul>
        )}

        <TodoFooter
          setFilter={setFilter}
          filter={filter}
          counter={counter}
          deleteDone={deleteDone}
        />
      </div>
    </div>
  );
}

export default Home;
