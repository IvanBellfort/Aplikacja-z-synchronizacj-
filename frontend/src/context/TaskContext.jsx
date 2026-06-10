import { createContext, useEffect, useState } from "react";
import { syncTasks } from "../services/sync";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const data = localStorage.getItem("tasks");
    if (data) setTasks(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);

    window.addEventListener("online", on);
    window.addEventListener("offline", off);

    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  const addTask = (title) => {
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, completed: false, synced: false },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, synced: false }
          : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    if (!isOnline) return;

    syncTasks(tasks).then(() => {
      setTasks((prev) => prev.map((t) => ({ ...t, synced: true })));
    });
  }, [isOnline]);

  return (
    <TaskContext.Provider
      value={{ tasks, isOnline, addTask, toggleTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};