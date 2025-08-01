import React from "react";
import MainSidebar from "./MainSidebar";
import { Outlet } from "react-router-dom";
import MainTopBar from "./MainTopBar";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 border-r bg-white">
        <MainSidebar />
      </aside>
      <div className="flex-1 flex flex-col">
        <header>
          <MainTopBar />
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
