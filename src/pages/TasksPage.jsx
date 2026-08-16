import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useTaskFilters } from "../hooks/useTaskFilters";
import { useDebounce } from "../hooks/useDebounce";
import { TaskCard } from "../components/tasks/TaskCard";
import { TaskFilters } from "../components/tasks/TaskFilters";
import { TaskForm } from "../components/tasks/TaskForm";

export function TasksPage() {
  const { state, addTask, updateTask, deleteTask, toggleTask } = useApp();
  const [filters, setFilters] = useState({search:"",status:"all",priority:"all",category:"all"});
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const debouncedSearch = useDebounce(filters.search);
  const activeFilters = {...filters, search: debouncedSearch};
  const visible = useTaskFilters(state.tasks, activeFilters);
  const categories = useMemo(() => [...new Set(state.tasks.map(t => t.category))], [state.tasks]);

  const save = task => { editing ? updateTask(task) : addTask(task); setEditing(null); setShowForm(false); };
  return <div>
    <header className="page-header"><div><span className="eyebrow">WORKSPACE</span><h1>Tasks</h1><p>Create, organize and track your work.</p></div><button className="primary" onClick={() => {setEditing(null);setShowForm(true)}}><Plus size={17}/> New task</button></header>
    <TaskFilters filters={filters} setFilters={setFilters} categories={categories}/>
    {showForm && <div className="panel form-panel"><TaskForm initialTask={editing} onSubmit={save} onCancel={() => {setShowForm(false);setEditing(null)}}/></div>}
    <div className="task-list-pro">{visible.map(task => <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} onEdit={task => {setEditing(task);setShowForm(true)}}/>)}{!visible.length && <div className="empty">No matching tasks.</div>}</div>
  </div>;
}