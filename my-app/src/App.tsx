import { useEffect } from "react";
import { useImmerReducer } from "use-immer";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import TodoFilter from "./components/TodoFilter";
import ConfirmModal from "./components/ConfirmModal";
import todoReducer, { initialState } from "./reducers/todoReducer";
import type { FilterType } from "./types";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  deleteTodo as deleteTodoApi,
  deleteCompletedTodos,
  toggleAllTodos,
  reorderTodosOnServer,
} from "./api/todos";
import "./App.css";

export default function App() {
  const [state, dispatch] = useImmerReducer(todoReducer, initialState);
  const { todos, filter, isModalOpen, draggedId, loading, error } = state;

  async function loadTodos() {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const data = await fetchTodos();
      dispatch({ type: "SET_TODOS", payload: data });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "加载任务失败",
      });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    loadTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredTodos = todos.filter((todo) => {
    switch (filter) {
      case "active":
        return todo.completed === false;
      case "completed":
        return todo.completed === true;
      case "all":
      default:
        return true;
    }
  });

  async function addTodo(text: string) {
    if (text.trim() === "") return;

    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const todo = await createTodo(text.trim());
      dispatch({ type: "ADD_TODO", payload: todo });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "添加任务失败",
      });
    }
  }

  async function toggleTodo(id: number) {
    const todo = todos.find((todo) => todo.id === id);
    if (!todo) return;

    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const updated = await updateTodo(id, { completed: !todo.completed });
      dispatch({ type: "UPDATE_TODO", payload: updated });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "更新任务失败",
      });
    }
  }

  async function deleteTodo(id: number) {
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      await deleteTodoApi(id);
      dispatch({ type: "DELETE_TODO", payload: id });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "删除任务失败",
      });
    }
  }

  async function editTodo(id: number, newText: string) {
    if (newText.trim() === "") return;

    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const updated = await updateTodo(id, { text: newText.trim() });
      dispatch({ type: "UPDATE_TODO", payload: updated });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "编辑任务失败",
      });
    }
  }

  async function toggleAll() {
    const target = !todos.every((todo) => todo.completed);

    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const result = await toggleAllTodos(target);
      dispatch({ type: "SET_TODOS", payload: result });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "切换任务状态失败",
      });
    }
  }

  async function reorderTodos(dragId: number | null, dropId: number) {
    if (dragId === null || dragId === dropId) return;

    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const reordered = await reorderTodosOnServer(dragId, dropId);
      dispatch({ type: "SET_TODOS", payload: reordered });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "排序失败",
      });
    } finally {
      dispatch({ type: "SET_DRAGGED_ID", payload: null });
    }
  }

  function handleClearClick() {
    dispatch({ type: "SET_MODAL_OPEN", payload: true });
  }

  async function confirmClear() {
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      await deleteCompletedTodos();
      dispatch({ type: "CLEAR_COMPLETED" });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err instanceof Error ? err.message : "清除已完成任务失败",
      });
    }
  }

  function setFilter(filter: FilterType) {
    dispatch({ type: "SET_FILTER", payload: filter });
  }

  function setDraggedId(id: number | null) {
    dispatch({ type: "SET_DRAGGED_ID", payload: id });
  }

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const hasTodos = todos.length > 0;
  const allCompleted = hasTodos && todos.every((todo) => todo.completed);

  return (
    <div className="app">
      <h1>Todo List</h1>

      {error && (
        <div className="error">
          <span>{error}</span>
          <button onClick={loadTodos}>重试</button>
        </div>
      )}

      <TodoForm onAdd={addTodo} />
      <TodoFilter filter={filter} onChange={setFilter} />

      {hasTodos && (
        <button className="toggle-all" onClick={toggleAll}>
          {allCompleted ? "取消全选" : "全部完成"}
        </button>
      )}

      {loading ? (
        <div className="loading">加载中...</div>
      ) : (
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          onReorder={reorderTodos}
          draggedId={draggedId}
          setDraggedId={setDraggedId}
        />
      )}

      {todos.length > 0 && (
        <div className="todo-footer">
          <span>剩余 {activeCount} 项</span>
          {completedCount > 0 && (
            <button onClick={handleClearClick}>清除已完成</button>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={isModalOpen}
        title="确认清除"
        message="确定要清除所有已完成的任务吗？此操作无法撤销。"
        onConfirm={confirmClear}
        onCancel={() => dispatch({ type: "SET_MODAL_OPEN", payload: false })}
      />
    </div>
  );
}
