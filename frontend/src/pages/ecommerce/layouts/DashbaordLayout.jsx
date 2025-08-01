import React from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "./DashbaordSidebar";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 border-r bg-white">
        <DashboardSidebar />
      </aside>
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;