import { Todo } from '@/app/types';

type TodoItemProps = Todo & {
  handleCheck: (key: string) => void;
  deleteTodo: (key: string) => void;
};
export default function TodoItem({
  id,
  value,
  isChecked,
  handleCheck,
  deleteTodo,
}: TodoItemProps) {
  return (
    <li className="flex items-center justify-between px-3 py-5 border">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => handleCheck(id)}
          id={`input-${id}`}
          className="w-5 h-5"
        />
        <label
          htmlFor={`input-${id}`}
          className={isChecked ? 'line-through text-gray-400' : ''}
        >
          {value}
        </label>
      </div>

      <button
        type="button"
        onClick={() => deleteTodo(id)}
        className="text-sm text-red-500 hover:underline"
      >
        삭제
      </button>
    </li>
  );
}
