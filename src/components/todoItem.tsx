import type { Todo } from "@/types/todo";
import { useState } from "react";
import useTodo from "@/hooks/useTodo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 p-4 rounded-lg shadow-md border transition 
        ${
          todo.completed
            ? "bg-green-100 border-green-400"
            : "bg-white border-gray-300"
        }`}
    >
      <div className="flex items-center gap-3 flex-1">
        <Switch
          checked={todo.completed}
          onCheckedChange={() => toggleComplete(todo.id)}
        />

        {isEditing ? (
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
            className="flex-1 border-blue-400 focus:ring-blue-500"
          />
        ) : (
          <span
            className={`flex-1 font-medium ${
              todo.completed ? "line-through text-gray-500" : "text-gray-800"
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {isEditing ? (
          <Button size="sm" onClick={handleUpdate} disabled={loading}>
            Save
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsEditing(true)}
            disabled={loading}
          >
            Edit
          </Button>
        )}
        <Button
          size="sm"
          variant="destructive"
          onClick={() => deleteTodo(todo.id)}
          disabled={loading}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};
