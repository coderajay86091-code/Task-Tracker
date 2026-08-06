import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  deleteTask,
  toggleTask,
}) {
  if (tasks.length === 0) {
    return (
      <h2 style={{ textAlign: "center" }}>
        No Tasks Found
      </h2>
    );
  }

  return (
    <section>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      ))}
    </section>
  );
}