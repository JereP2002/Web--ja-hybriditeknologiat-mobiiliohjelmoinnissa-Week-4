export type Todo = {
  id: number;
  text: string;
  completed: boolean;
}
export type TodoAction =
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "REMOVE_TODO"; payload: { id: number } }
  | { type: "TOGGLE_TODO"; payload: { id: number } }
