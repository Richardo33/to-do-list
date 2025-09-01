import React from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Props = {
  todo: Todo;
  onToggle: (id: number) => void;
};

function TodoList({ todo, onToggle }: Props) {
  return (
    <li
      //   onClick={() => onToggle(todo.id)}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "5px",
        marginTop: "5px",
        padding: "8px 12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        // textDecoration: todo.completed ? "line-through" : "none",
        backgroundColor: todo.completed ? "#dcedc8" : "#fff",
      }}
    >
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#888" : "black",
        }}
      >
        {todo.text}
      </span>

      <label
        style={{
          position: "relative",
          display: "inline-block",
          width: 50,
          height: 25,
        }}
      >
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={{ opacity: 0, width: 0, height: 0 }}
        />
        <span
          style={{
            position: "absolute",
            cursor: "pointer",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: todo.completed ? "#4caf50" : "#ccc",
            transition: ".4s",
            borderRadius: "25px",
          }}
        />
        <span
          style={{
            position: "absolute",
            content: '""',
            height: "18px",
            width: "18px",
            left: todo.completed ? "26px" : "4px",
            bottom: "3.5px",
            backgroundColor: "white",
            transition: ".4s",
            borderRadius: "50%",
          }}
        />
      </label>
    </li>
  );
}

export default TodoList;
