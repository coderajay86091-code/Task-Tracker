"use client";

import { useEffect, useState } from "react";

import Header from "../components/Header";
import TaskStats from "../components/TaskStats";
import FilterButtons from "../components/FilterButtons";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Footer from "../components/Footer";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load tasks from localStorage
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");

    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      const defaultTasks = [
        {
          id: 1,
          title: "Learn Next.js Components",
          description: "Complete assignment on components and state.",
          completed: false,
          priority: "High",
        },
        {
          id: 2,
          title: "Explore Open Source",
          description: "Find 3 interesting GitHub repositories.",
          completed: true,
          priority: "Medium",
        },
      ];

      setTasks(defaultTasks);
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle Task
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <main className="container">
      <Header />

      <TaskStats tasks={tasks} />

      <FilterButtons
        filter={filter}
        setFilter={setFilter}
      />

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

      <Footer />
    </main>
  );
}