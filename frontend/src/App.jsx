import { TaskProvider } from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

export default function App() {
  return (
    <TaskProvider>
      <div className="container">
        <h1>TaskFlow Sync</h1>
        <TaskForm />
        <TaskList />
      </div>
    </TaskProvider>
  );
}