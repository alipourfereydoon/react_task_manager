import { useMemo } from "react";

export function useTaskFilters(tasks, { search, status, priority, category }) {
  return useMemo(() => tasks.filter(task => {
    const text = `${task.title} ${task.description}`.toLowerCase();
    return (
      text.includes(search.toLowerCase()) &&
      (status === "all" || task.status === status) &&
      (priority === "all" || task.priority === priority) &&
      (category === "all" || task.category === category)
    );
  }), [tasks, search, status, priority, category]);
}