import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TodoProvider } from "./context/todoProvider";
import ToDoForms from "./pages/toDoForms";
import ToDoList from "./pages/toDoList";
function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#74ebd5] to-[#9face6] p-6">
        <Card className="w-full max-w-lg h-[600px] flex flex-col shadow-xl border-2 border-cyan-400 bg-white">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold">
              Todo App
            </CardTitle>
          </CardHeader>
          <div className="p-4 border-b">
            <ToDoForms />
          </div>
          <CardContent className="flex-1 overflow-y-auto p-4">
            <ToDoList />
          </CardContent>
        </Card>
      </div>
    </TodoProvider>
  );
}
export default App;
