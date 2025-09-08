import { useContext } from "react";
import { ToDoContext } from "../context/todoContext";

const useTodo = () => {
  const context = useContext(ToDoContext);

  if (!context) {
    throw new Error("useTodo must be used within a Provider");
  }
  return context;
};

export default useTodo;
