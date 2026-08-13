import { useState, KeyboardEvent } from "react";
import { TodoItemProps } from "../types";

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
  onReorder,
  draggedId,
  setDraggedId,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEdit() {
    setIsEditing(true);
    setEditText(todo.text);
  }

  async function handleSave() {
    const trimmed = editText.trim();
    if (trimmed === "") {
      setIsEditing(false);
      setEditText(todo.text);
      return;
    }
    await onEdit(todo.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setIsEditing(false);
    setEditText(todo.text);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  }

  return (
    <li
      className={`todo-item ${todo.completed ? "completed" : ""} ${
        draggedId === todo.id ? "dragging" : ""
      }`}
      draggable={!isEditing}
      onDragStart={() => setDraggedId(todo.id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onReorder(draggedId, todo.id)}
      onDragEnd={() => setDraggedId(null)}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <input
          className="todo-edit-input"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span>{todo.text}</span>
      )}
      {isEditing ? (
        <>
          <button className="todo-save" onClick={handleSave}>
            保存
          </button>
          <button className="todo-cancel" onClick={handleCancel}>
            取消
          </button>
        </>
      ) : (
        <>
          <button className="todo-edit" onClick={handleEdit}>
            编辑
          </button>
          <button onClick={() => onDelete(todo.id)}>删除</button>
        </>
      )}
    </li>
  );
}
