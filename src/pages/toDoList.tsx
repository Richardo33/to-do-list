import { TodoItem } from "@/components/todoItem";
import useTodo from "@/hooks/useTodo";

function ToDoList() {
  const { todos, loading } = useTodo();

  return (
    <div className="space-y-3 mt-4">
      {loading && (
        <p className="text-center text-sm text-muted-foreground">Loading...</p>
      )}

      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default ToDoList;
