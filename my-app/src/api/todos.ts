import type { Todo } from "../types";

const API_URL = "http://localhost:3000/api";

// 泛型请求函数
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`请求失败: ${res.status}`);
  }

  return res.json();
}

export async function fetchTodos(): Promise<Todo[]> {
  return request<Todo[]>("/todos");
}

export async function createTodo(text: string): Promise<Todo> {
  return request<Todo>("/todos", {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

export async function updateTodo(
  id: number,
  updates: Partial<Pick<Todo, "text" | "completed">>,
): Promise<Todo> {
  return request<Todo>(`/todos/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

export async function deleteTodo(id: number): Promise<void> {
  await request<void>(`/todos/${id}`, {
    method: "DELETE",
  });
}

export async function deleteCompletedTodos(): Promise<Todo[]> {
  return request<Todo[]>("/todos/completed", {
    method: "DELETE",
  });
}

export async function toggleAllTodos(completed: boolean): Promise<Todo[]> {
  return request<Todo[]>("/todos/toggle-all", {
    method: "PATCH",
    body: JSON.stringify({ completed }),
  });
}

export async function reorderTodosOnServer(
  dragId: number,
  dropId: number,
): Promise<Todo[]> {
  return request<Todo[]>("/todos/reorder", {
    method: "POST",
    body: JSON.stringify({ dragId, dropId }),
  });
}
