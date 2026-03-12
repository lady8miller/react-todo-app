function TaskItem({ task, toggleTask, deleteTask }) {

  return (
    <li className="task-item">

      <div
        className={`checkbox ${task.completed ? "checked" : ""}`}
        onClick={() => toggleTask(task.id)}
      />

      <div
        className={`task-title ${task.completed ? "completed" : ""}`}
      >
        {task.text}
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        ✕
      </button>

    </li>
  );
}

export default TaskItem;