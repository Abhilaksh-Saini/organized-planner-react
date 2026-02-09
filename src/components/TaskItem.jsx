function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <div className={`task ${task.completed ? "done" : ""}`}>
      <div>
        <h3>{task.title}</h3>
        <p>{task.date}</p>
        <span className={`priority ${task.priority}`}>
          {task.priority}
        </span>
      </div>

      <div className="actions">
        <button onClick={() => toggleComplete(task.id)}>
          ✓
        </button>
        <button onClick={() => deleteTask(task.id)}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
