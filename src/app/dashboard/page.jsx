// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";

// export default function Dashboard() {
//   const router = useRouter();

//   useEffect(() => {
//     const auth = localStorage.getItem("auth");

//     if (!auth) {
//       router.push("/logout");
//     }
//   }, []);

//   return <h1>Dashboard Page</h1>;
// }
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Folder,
  Users,
  CheckCircle,
  Clock,
} from "lucide-react";

/* ---------- Stat Card ---------- */
const StatCard = ({ icon: Icon, color, label, value }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border">
    <div className={`p-3 rounded-xl w-fit ${color}`}>
      <Icon className="text-white" size={22} />
    </div>
    <h3 className="text-2xl font-bold mt-3">{value}</h3>
    <p className="text-gray-500">{label}</p>
  </div>
);

/* ---------- Project Row (NO IMAGE) ---------- */
const ProjectRow = ({ project }) => (
  <div className="p-4 border rounded-xl mb-3">
    <div className="flex justify-between">
      <div>
        <h3 className="font-bold">{project.title}</h3>
        <p className="text-gray-500 text-sm">{project.client}</p>
      </div>

      <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600">
        {project.status}
      </span>
    </div>

    <div className="mt-2 text-sm text-gray-500 flex justify-between">
      <span>Due: {project.due_date}</span>
      <span>{project.progress_percentage}%</span>
    </div>

    <div className="w-full bg-gray-200 h-2 rounded mt-2">
      <div
        className="bg-blue-500 h-2 rounded"
        style={{ width: `${project.progress_percentage}%` }}
      />
    </div>
  </div>
);

/* ---------- Activity Item ---------- */
const ActivityItem = ({ text, time }) => (
  <div className="mb-4 border-l-2 pl-3 border-blue-400">
    <p className="font-medium">{text}</p>
    <p className="text-sm text-gray-400">{time}</p>
  </div>
);

/* ---------- MAIN ---------- */
export default function DashboardPage() {
  const router = useRouter();

  const [projects, setProjects] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  /* AUTH */
  useEffect(() => {
    const auth = localStorage.getItem("auth");
    if (!auth) router.push("/login");
    else setLoading(false);
  }, [router]);

  /* LOAD JSON */
  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("/data.json");
      const data = await res.json();

      setProjects(data.projects || []);

      // demo activity (JSON e na thakle auto create)
      setActivity([
        { text: "New project added", time: "2 hours ago" },
        { text: "Client meeting done", time: "5 hours ago" },
        { text: "Budget approved", time: "1 day ago" },
      ]);
    };

    loadData();
  }, []);

  /* STATS */
  const completed = projects.filter(p => p.status === "Completed").length;
  const progress = projects.filter(p => p.status === "In Progress").length;

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 ">

        <StatCard icon={Folder} color="bg-blue-500" label="Total Projects" value={projects.length} />
        <StatCard icon={Users} color="bg-green-500" label="Clients" value={new Set(projects.map(p => p.client)).size} />
        <StatCard icon={CheckCircle} color="bg-purple-500" label="Completed" value={completed} />
        <StatCard icon={Clock} color="bg-orange-500" label="In Progress" value={progress} />

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* RECENT PROJECTS */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold mb-4">Recent Projects</h2>

          {projects.slice(0, 5).map((p) => (
            <ProjectRow key={p.id} project={p} />
          ))}
        </div>

        {/* RECENT ACTIVITY */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>

          {activity.map((a, i) => (
            <ActivityItem key={i} text={a.text} time={a.time} />
          ))}
        </div>

      </div>

    </div>
  );
}