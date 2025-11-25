import React from "react";

function TaskItem({ task, deleteTask, toggleComplete }) {
  const priorityClass = {
    High: "priority-high",
    Medium: "priority-medium",
    Low: "priority-low",
  };

  return (
    <div className={`task-item ${task.isCompleted ? "completed" : ""}`}>
      <div className="task-header">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => toggleComplete(task.id)}
        />

        <h3>{task.title}</h3>
      </div>

      <p>{task.description}</p>

      <span className={`priority-label ${priorityClass[task.priority]}`}>
        {task.priority}
      </span>

      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
