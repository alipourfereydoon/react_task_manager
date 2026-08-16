import { Check, Pencil, Trash2 } from "lucide-react";
export function TaskCard({ task, onToggle, onDelete, onEdit }) {
  return (
    <article className={`task-card ${task.status === "completed" ? "completed" : ""}`}>
      <button className="check-btn" onClick={() => onToggle(task.id)} aria-label="Toggle task">
        {task.status === "completed" ? <Check size={17}/> : null}
      </button>
      <div className="task-body">
        <div className="task-title-row"><h3>{task.title}</h3><span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span></div>
        <p>{task.description}</p>
        <div className="task-meta"><span>{task.category}</span><span>Due {task.dueDate}</span><span className={`status ${task.status}`}>{task.status}</span></div>
      </div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={16}/></button>
        <button onClick={() => onDelete(task.id)} aria-label="Delete task"><Trash2 size={16}/></button>
      </div>
    </article>
  );
}