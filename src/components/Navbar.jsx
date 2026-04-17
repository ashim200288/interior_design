"use client";

//import { LayoutDashboard } from "lucide-react";

const Navbar = () => {
  return (
    <header className="flex items-center justify-between w-full bg-white px-6 py-4">

      {/* Left Side */}
      <div className="flex items-center gap-3">
        {/* <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <LayoutDashboard size={22} />
        </div> */}

        {/* <div>
          <h2 className="text-lg font-bold">DesignHub</h2>
          <p className="text-xs text-gray-400">Interior Design Dashboard</p>
        </div> */}
      </div>

      {/* Right Side */}
      <div className="text-right">
        <p className="text-sm font-semibold">Admin User</p>
        <p className="text-xs text-gray-500">admin@designhub.com</p>
      </div>

    </header>
  );
};

export default Navbar;