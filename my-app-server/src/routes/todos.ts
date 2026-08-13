import { Hono } from "hono";
import type { Todo, TodoUpdates, ReorderRequest } from "../types.js";
import * as store from "../store.js";

const todosRoute = new Hono();

// 获取所有任务
todosRoute.get("/", (c) => {
  // 返回响应
  return c.json(store.getTodos());
});

// 添加任务
todosRoute.post("/", async (c) => {
  // 用 c.req.json 处理请求体
  const { text } = await c.req.json<{ text: string }>();

  if (typeof text !== "string" || text.trim() === "") {
    return c.json({ error: "invalid text" }, 400);
  }

  const todo: Todo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  };
  store.addTodo(todo);
  return c.json(todo, 201);
});

// 拖拽排序（必须放在 /:id 前面，否则会被当成 id 处理）
todosRoute.post("/reorder", async (c) => {
  const { dragId, dropId } = await c.req.json<ReorderRequest>();

  const result = store.reorderTodos(dragId, dropId);
  if (!result) return c.json({ error: "invalid id" }, 400);

  return c.json(result);
});

// 清除已完成任务（必须放在 /:id 前面）
todosRoute.delete("/completed", (c) => {
  const remaining = store.clearCompletedTodos();
  return c.json(remaining);
});

// 全部选中 / 取消全选（必须放在 /:id 前面）
todosRoute.patch("/toggle-all", async (c) => {
  const { completed } = await c.req.json<{ completed: boolean }>();
  const result = store.toggleAllTodos(completed);
  return c.json(result);
});

// 更新任务
todosRoute.patch("/:id", async (c) => {
  // c.req.param("id") 获取url参数，路径参数
  const id = Number(c.req.param("id"));
  const updates = await c.req.json<TodoUpdates>();

  if (updates.text !== undefined && updates.text.trim() === "") {
    return c.json({ error: "invalid text" }, 400);
  }

  const todo = store.updateTodo(id, {
    text: updates.text?.trim(),
    completed: updates.completed,
  });

  if (!todo) return c.json({ error: "not found" }, 404);

  return c.json(todo);
});

// 删除任务
todosRoute.delete("/:id", (c) => {
  const id = Number(c.req.param("id"));
  store.deleteTodo(id);
  return c.json({ success: true });
});

export default todosRoute;
