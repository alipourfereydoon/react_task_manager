import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { seedTasks } from "../data/seedTasks";

const AppContext = createContext(null);
const STORAGE_KEY = "taskflow-pro-state";

function initialState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return { tasks: seedTasks, theme: "light" };
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [{ ...action.payload, id: crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10) }, ...state.tasks] };
    case "UPDATE_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t) };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case "TOGGLE_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload ? { ...t, status: t.status === "completed" ? "todo" : "completed" } : t) };
    case "SET_THEME":
      return { ...state, theme: action.payload };
    case "RESET":
      return { tasks: seedTasks, theme: "light" };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.dataset.theme = state.theme;
  }, [state]);

  const value = useMemo(() => ({
    state,
    addTask: task => dispatch({ type: "ADD_TASK", payload: task }),
    updateTask: task => dispatch({ type: "UPDATE_TASK", payload: task }),
    deleteTask: id => dispatch({ type: "DELETE_TASK", payload: id }),
    toggleTask: id => dispatch({ type: "TOGGLE_TASK", payload: id }),
    setTheme: theme => dispatch({ type: "SET_THEME", payload: theme }),
    resetData: () => dispatch({ type: "RESET" })
  }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}