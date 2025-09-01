import React, { useState } from "react";
import TodoList from "./todo-list";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function TodoContainer() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Checkpoint 1", completed: false },
    { id: 2, text: "Checkpoint 2", completed: false },
    { id: 3, text: "Checkpoint 3", completed: false },
    { id: 4, text: "Checkpoint 4", completed: false },
    { id: 5, text: "Checkpoint 5", completed: false },
    { id: 6, text: "Checkpoint 6", completed: false },
    { id: 7, text: "Checkpoint 7", completed: false },
    { id: 8, text: "Checkpoint 8", completed: false },
  ]);

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        border: "2px solid #00bcd4",
        borderRadius: "15px",
        backgroundColor: "#e0f7fa",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        height: "500px",
        overflowY: "auto",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          backgroundColor: "aqua",
          borderRadius: "15px",
        }}
      >
        To-do List
      </h1>
      <ul style={{ paddingLeft: "5px", listStyle: "none" }}>
        {todos.map((todo) => (
          <TodoList key={todo.id} todo={todo} onToggle={toggleTodo} />
        ))}
      </ul>
    </div>
  );
}

export default TodoContainer;
