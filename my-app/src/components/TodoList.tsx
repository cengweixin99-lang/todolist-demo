import TodoItem from "./TodoItem";
import { TodoListProps } from "../types";

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
  onReorder,
  draggedId,
  setDraggedId,
}: TodoListProps) {
  if (todos.length === 0) {
    return <p className="empty">暂无任务，添加一个吧</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onReorder={onReorder}
          draggedId={draggedId}
          setDraggedId={setDraggedId}
        />
      ))}
    </ul>
  );
}
