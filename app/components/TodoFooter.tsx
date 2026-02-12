import { Filter } from '@/app/types';

type TodoFooterProps = {
  counter: number;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  deleteDone: () => void;
};
export default function TodoFooter({
  counter,
  filter,
  setFilter,
  deleteDone,
}: TodoFooterProps) {
  return (
    <div className="flex items-center justify-between px-1 py-5 mt-4 text-sm">
      <p>{counter}개 남음!</p>

      <ul className="flex gap-2">
        {(['all', 'active', 'done'] as Filter[]).map((f) => (
          <li
            key={f}
            onClick={() => setFilter(f)}
            className={`cursor-pointer rounded px-2 py-1 ${
              filter === f
                ? 'border border-yellow-500'
                : 'hover:border border-yellow-500'
            }`}
          >
            {f === 'all' && '전체'}
            {f === 'active' && '진행중'}
            {f === 'done' && '완료'}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={deleteDone}
        className="px-2 py-1 text-white bg-red-500 rounded hover:bg-red-600"
      >
        완료 전체 삭제
      </button>
    </div>
  );
}
