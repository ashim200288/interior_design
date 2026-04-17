
"use client";

import { useEffect, useState } from "react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Status");

  // 👉 NEW STATE
  const [selectedProject, setSelectedProject] = useState(null);

  /* LOAD DATA */
  useEffect(() => {
    const load = async () => {
      const res = await fetch("/data.json");
      const data = await res.json();
      setProjects(data.projects || []);
    };
    load();
  }, []);

  /* FILTERED DATA */
  const filteredProjects = projects.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "All Status" ? true : p.status === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 container mx-auto">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Projects
          </h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">
            Manage and track all your interior design projects
          </p>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex justify-between mb-4">
        <input
          className="border p-2 rounded w-1/2"
          placeholder="Search projects..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All Status</option>
          <option>Planning</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {filteredProjects.map((p) => (
          <div
            key={p.id}
            onClick={() => setSelectedProject(p)} // 👈 CLICK
            className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-lg transition"
          >
            <img
              src={p.image_url}
              alt={p.title}
              className="w-full h-40 object-cover rounded-lg"
            />

            <h2 className="font-bold mt-2">{p.title}</h2>
            <p className="text-gray-500 text-sm">{p.client}</p>

            <div className="flex justify-between text-sm mt-2">
              <span>{p.due_date}</span>
              <span>{p.budget} {p.currency}</span>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded mt-2">
              <div
                className="bg-blue-500 h-2 rounded"
                style={{ width: `${p.progress_percentage}%` }}
              />
            </div>

            <div className="flex justify-between mt-2">
              <span className="text-sm">{p.status}</span>
              <span className="text-sm">{p.progress_percentage}%</span>
            </div>
          </div>
        ))}

      </div>

      {/* 🔥 MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          
          <div className="bg-white rounded-xl p-6 w-[90%] md:w-[500px]">

            <img
              src={selectedProject.image_url}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <h2 className="text-xl font-bold mb-2">
              {selectedProject.title}
            </h2>

            <p className="text-gray-500 mb-2">
              Client: {selectedProject.client}
            </p>

            <p className="text-sm mb-2">
              Budget: {selectedProject.budget} {selectedProject.currency}
            </p>

            <p className="text-sm mb-2">
              Due Date: {selectedProject.due_date}
            </p>

            <p className="text-sm mb-4">
              Status: {selectedProject.status}
            </p>

            <div className="w-full bg-gray-200 h-3 rounded mb-4">
              <div
                className="bg-blue-500 h-3 rounded"
                style={{
                  width: `${selectedProject.progress_percentage}%`,
                }}
              />
            </div>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedProject(null)}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}