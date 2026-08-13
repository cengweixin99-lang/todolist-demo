export type FilterType = "all" | "active" | "completed";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface TodoState {
  todos: Todo[];
  filter: FilterType;
  isModalOpen: boolean;
  draggedId: number | null;
  loading: boolean;
  error: string | null;
}

export type TodoAction =
  | { type: "SET_TODOS"; payload: Todo[] }
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "UPDATE_TODO"; payload: Todo }
  | { type: "DELETE_TODO"; payload: number }
  | { type: "TOGGLE_ALL"; payload: boolean }
  | { type: "CLEAR_COMPLETED" }
  | { type: "SET_FILTER"; payload: FilterType }
  | { type: "SET_MODAL_OPEN"; payload: boolean }
  | { type: "SET_DRAGGED_ID"; payload: number | null }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

export interface TodoFormProps {
  onAdd: (text: string) => void;
}

export interface TodoFilterProps {
  filter: FilterType;
  onChange: (filter: FilterType) => void;
}

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
  onReorder: (dragId: number | null, dropId: number) => void;
  draggedId: number | null;
  setDraggedId: (id: number | null) => void;
}

export interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
  onReorder: (dragId: number | null, dropId: number) => void;
  draggedId: number | null;
  setDraggedId: (id: number | null) => void;
}

export interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}
