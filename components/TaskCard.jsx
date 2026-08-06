export default function TaskCard({
  task,
  deleteTask,
  toggleTask,
}) {
  return (
    <div
      className={
        task.completed
          ? "task-card completed"
          : "task-card"
      }
    >
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        <strong>Status:</strong>{" "}
        {task.completed ? "Completed ✅" : "Pending"}
      </p>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      <button
        className="complete-btn"
        onClick={() => toggleTask(task.id)}
      >
        {task.completed
          ? "Mark Pending"
          : "Mark Completed"}
      </button>

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}