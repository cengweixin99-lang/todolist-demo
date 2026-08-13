import { TodoFilterProps, FilterType } from "../types";

const FILTERS: { value: FilterType; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "active", label: "未完成" },
  { value: "completed", label: "已完成" },
];

export default function TodoFilter({ filter, onChange }: TodoFilterProps) {
  return (
    <div className="todo-filter">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          className={filter === item.value ? "selected" : ""}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
