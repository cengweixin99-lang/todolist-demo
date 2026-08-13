import type { Todo } from "./types.js";

let todos: Todo[] = [];

export function getTodos(): Todo[] {
  return todos;
}

export function addTodo(todo: Todo): void {
  todos.push(todo);
}

// Partial，将一个类型中所有的属性都变成可选的
export function updateTodo(id: number, updates: Partial<Todo>): Todo | undefined {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return undefined;

  if (updates.text !== undefined) todo.text = updates.text;
  if (updates.completed !== undefined) todo.completed = updates.completed;

  return todo;
}

export function deleteTodo(id: number): void {
  todos = todos.filter((t) => t.id !== id);
}

export function clearCompletedTodos(): Todo[] {
  todos = todos.filter((t) => !t.completed);
  return todos;
}

export function toggleAllTodos(completed: boolean): Todo[] {
  todos.forEach((todo) => {
    todo.completed = completed;
  });
  return todos;
}

export function reorderTodos(dragId: number, dropId: number): Todo[] | undefined {
  const dragIndex = todos.findIndex((t) => t.id === dragId);
  const dropIndex = todos.findIndex((t) => t.id === dropId);

  if (dragIndex === -1 || dropIndex === -1) return undefined;

  const [removed] = todos.splice(dragIndex, 1);
  todos.splice(dropIndex, 0, removed);

  return todos;
}
