import type { TodoState, TodoAction } from "../types";

export const initialState: TodoState = {
  todos: [],
  filter: "all",
  isModalOpen: false,
  draggedId: null,
  loading: false,
  error: null,
};

export default function todoReducer(
  draft: TodoState,
  action: TodoAction,
): void {
  switch (action.type) {
    case "SET_TODOS":
      draft.todos = action.payload;
      break;

    case "ADD_TODO":
      draft.todos.push(action.payload);
      break;

    case "UPDATE_TODO": {
      const todo = draft.todos.find((todo) => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
        todo.completed = action.payload.completed;
      }
      break;
    }

    case "DELETE_TODO":
      draft.todos = draft.todos.filter((todo) => todo.id !== action.payload);
      break;

    case "TOGGLE_ALL":
      draft.todos.forEach((todo) => {
        todo.completed = action.payload;
      });
      break;

    case "CLEAR_COMPLETED":
      draft.todos = draft.todos.filter((todo) => !todo.completed);
      draft.isModalOpen = false;
      break;

    case "SET_FILTER":
      draft.filter = action.payload;
      break;

    case "SET_MODAL_OPEN":
      draft.isModalOpen = action.payload;
      break;

    case "SET_DRAGGED_ID":
      draft.draggedId = action.payload;
      break;

    case "SET_LOADING":
      draft.loading = action.payload;
      break;

    case "SET_ERROR":
      draft.error = action.payload;
      break;

    default:
      break;
  }
}
