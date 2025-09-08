import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useTodo from "@/hooks/useTodo";
import React, { useState } from "react";

const ToDoForms = () => {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full">
      <Input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1"
        placeholder="Add task"
      />
      <Button type="submit" disabled={loading}>
        Add
      </Button>
    </form>
  );
};

export default ToDoForms;
