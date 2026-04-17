"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  FolderHeart,
  Wallet,
  Calendar,
  MessageSquare,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, href: "/dashboard" },
    { name: "Projects", icon: <Briefcase size={20} />, href: "/projects" },
    { name: "Clients", icon: <Users size={20} />, href: "/clients" },
    { name: "Portfolio", icon: <FolderHeart size={20} />, href: "/portfolio" },
    { name: "Budget", icon: <Wallet size={20} />, href: "/budget" },
    { name: "Appointments", icon: <Calendar size={20} />, href: "/appointments" },
    { name: "Messages", icon: <MessageSquare size={20} />, href: "/messages" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/logout");
  };

  return (
    <div className="w-64 h-screen bg-white  flex flex-col">

      {/* Logo Section */}
      <div className="flex items-center gap-3 p-4 ">
        <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <LayoutDashboard size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold">DesignHub</h2>
          <p className="text-xs text-gray-400">Interior Design</p>
        </div>
      </div>

      {/* Menu */}
      <ul className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, i) => (
          <li key={i}>
            <Link
              href={item.href}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100"
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Logout */}
      <div className="p-4 ">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 hover:text-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </div>
  );
};

export default Sidebar;