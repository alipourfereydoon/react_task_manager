import { useEffect, useState } from "react";
const empty = { title: "", description: "", category: "Development", priority: "Medium", status: "todo", dueDate: "" };

export function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialTask || empty);
  useEffect(() => setForm(initialTask || empty), [initialTask]);
  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  return (
    <form className="task-form" onSubmit={e => { e.preventDefault(); if (form.title.trim()) onSubmit(form); }}>
      <div className="form-grid">
        <label>Title<input name="title" value={form.title} onChange={change} placeholder="Task title" required /></label>
        <label>Due date<input name="dueDate" type="date" value={form.dueDate} onChange={change} /></label>
        <label className="wide">Description<textarea name="description" value={form.description} onChange={change} placeholder="Describe the task..." rows="3"/></label>
        <label>Category<select name="category" value={form.category} onChange={change}><option>Development</option><option>Learning</option><option>Career</option><option>Personal</option></select></label>
        <label>Priority<select name="priority" value={form.priority} onChange={change}><option>High</option><option>Medium</option><option>Low</option></select></label>
        <label>Status<select name="status" value={form.status} onChange={change}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></label>
      </div>
      <div className="form-actions"><button type="button" className="secondary" onClick={onCancel}>Cancel</button><button className="primary">{initialTask ? "Save changes" : "Create task"}</button></div>
    </form>
  );
}