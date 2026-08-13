export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface ReorderRequest {
  dragId: number;
  dropId: number;
}

export interface TodoUpdates {
  text?: string;
  completed?: boolean;
}
