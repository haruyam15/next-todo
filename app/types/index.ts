export type Todo = {
  id: string;
  value: string;
  isChecked: boolean;
};

export type Filter = 'all' | 'active' | 'done';
