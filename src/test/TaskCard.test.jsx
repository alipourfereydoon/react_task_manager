import { render, screen } from "@testing-library/react";
import { TaskCard } from "../components/tasks/TaskCard";

test("renders task title and priority", () => {
  render(<TaskCard task={{id:"1",title:"Learn React",description:"Practice hooks",category:"Learning",priority:"High",status:"todo",dueDate:"2026-08-20"}} onToggle={()=>{}} onDelete={()=>{}} onEdit={()=>{}} />);
  expect(screen.getByText("Learn React")).toBeInTheDocument();
  expect(screen.getByText("High")).toBeInTheDocument();
});