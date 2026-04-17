"use client";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="h-screen flex overflow-hidden">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex-shrink-0">
        <Sidebar />
      </aside>

      {/* Right side */}
      <div className="flex flex-col flex-1 h-screen">

        {/* Navbar */}
        <header className="h-16 bg-white border-b flex items-center px-6">
          <Navbar />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {children}
        </main>

      </div>
    </div>
  );
}