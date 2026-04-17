"use client";

import { useEffect, useState } from "react";

export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  // LOAD DATA
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("/data.json");
        const data = await res.json();
        setProjects(data.projects || []);
      } catch (err) {
        console.log(err);
      }
    };

    loadData();
  }, []);

  // FILTER
  const filtered = projects.filter((p) => {
    const matchSearch = p.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || p.category === filter;

    return matchSearch && matchFilter;
  });

  const categories = [
    "All",
    ...new Set(projects.map((p) => p.category)),
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 container mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <p className="text-gray-500">
            Manage and view your projects
          </p>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search projects..."
          className="flex-1 p-2 border rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-2 flex-wrap">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 rounded ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {filtered.map((p) => (
          <div
            key={p.id}
            onClick={() => setSelected(p)}
            className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden"
          >

            {/* BLACK SCREEN INSTEAD OF IMAGE */}
            <div className="w-full h-44 bg-black flex items-center justify-center">
              <span className="text-white text-sm opacity-70">
                No Preview
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-4">

              <h2 className="font-semibold text-lg">
                {p.title}
              </h2>

              <p className="text-gray-500 text-sm mb-2">
                {p.desc}
              </p>

              <p className="text-gray-400 text-xs">
                Client: {p.client}
              </p>

              <p className="text-gray-400 text-xs text-right mt-2">
                {p.date}
              </p>

              <span className="inline-block mt-3 bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded">
                {p.category}
              </span>

            </div>

          </div>
        ))}

      </div>

      {/* MODAL */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 "
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >

            {/* BLACK SCREEN IN MODAL */}
            <div className="w-full h-56 bg-black flex items-center justify-center">
              <span className="text-white opacity-70">
                No Preview
              </span>
            </div>

            <div className="p-5">

              <h2 className="text-xl font-bold mb-2">
                {selected.title}
              </h2>

              <p className="text-gray-600 mb-3">
                {selected.desc}
              </p>

              <p className="text-sm text-gray-500">
                Client: {selected.client}
              </p>

              <p className="text-sm text-gray-500">
                Category: {selected.category}
              </p>

              <p className="text-sm text-gray-500">
                Date: {selected.date}
              </p>

              <button
                onClick={() => setSelected(null)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}