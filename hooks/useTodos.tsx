import { useReducer } from "react";
import { Todo } from "../Todo";

type TodoAction =
  | { type: "ADD"; payload: Todo }
  | { type: "REMOVE"; id: number }
  | { type: "TOGGLE"; id: number };

function reducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {

    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter(t => t.id !== action.id);

    case "TOGGLE":
      return state.map(t =>
        t.id === action.id
          ? { ...t, completed: !t.completed }
          : t
      );

    default:
      return state;
  }
}

export default function useTodos() {

  const [todos, dispatch] = useReducer(reducer, []);

  function addTodo(text: string) {
    if (!text.trim()) return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        text,
        completed: false
      }
    });
  }

  function toggleTodo(id: number) {
    dispatch({ type: "TOGGLE", id });
  }

  function removeTodo(id: number) {
    dispatch({ type: "REMOVE", id });
  }

  return { todos, addTodo, toggleTodo, removeTodo };
}
