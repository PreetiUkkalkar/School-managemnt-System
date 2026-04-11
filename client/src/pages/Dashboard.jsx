import { useState } from "react";
import Sidebar from "../components/Sidebar";
import StudentsPage from "../components/StudentsPage";
import TasksPage from "../components/TasksPage";
import DashboardHome from "../components/DashboardHome";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="flex">
        
        {/* SIDEBAR */}
        <Sidebar 
          activePage={activePage} 
          setActivePage={setActivePage} 
        />

        {/* MAIN CONTENT */}
        <main className="flex-1 p-8 overflow-auto">
          
          {activePage === "dashboard" && <DashboardHome />}
          {activePage === "students" && <StudentsPage />}
          {activePage === "tasks" && <TasksPage />}

        </main>

      </div>
    </div>
  );
}