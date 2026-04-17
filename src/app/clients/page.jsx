"use client";

import { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaUser } from "react-icons/fa";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // 👉 NEW STATE
  const [selectedClient, setSelectedClient] = useState(null);

  /* LOAD JSON */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/clients.json");

        if (!res.ok) {
          throw new Error("JSON not found");
        }

        const data = await res.json();
        setClients(data.clients || []);
      } catch (err) {
        setError("Failed to load clients");
        console.error(err);
      }
    };

    load();
  }, []);

  /* FILTER */
  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 container mx-auto">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Clients</h1>
        <p className="text-gray-500">Manage your client relationships</p>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search clients..."
        className="w-full p-4 mb-8 border rounded-xl focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {!error && clients.length === 0 && (
        <p className="text-gray-500">No clients found</p>
      )}

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filtered.map((c, i) => (
          <div
            key={i}
            onClick={() => setSelectedClient(c)} // 👈 CLICK
            className="bg-white rounded-2xl p-6 shadow  cursor-pointer hover:shadow-md transition"
          >
            {/* HEADER */}
            <div className="flex items-center gap-4 mb-4">

              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${c.bg}`}
              >
                {c.name.charAt(0)}
              </div>

              <div>
                <h2 className="font-bold">{c.name}</h2>
                <p className="text-xs text-gray-400">{c.location}</p>
              </div>

            </div>

            {/* INFO */}
            <div className="text-sm text-gray-600 space-y-2 border-b pb-4">

              <p className="flex items-center gap-2">
                <FaEnvelope /> {c.email}
              </p>

              <p className="flex items-center gap-2">
                <FaPhone /> {c.phone}
              </p>

            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 text-center text-sm mt-4">

              <div>
                <p className="text-gray-400 text-xs">Active</p>
                <p className="font-bold">{c.active}</p>
              </div>

              <div className="border-x">
                <p className="text-gray-400 text-xs">Total</p>
                <p className="font-bold">{c.total}</p>
              </div>

              <div>
                <p className="text-gray-400 text-xs">Spent</p>
                <p className="font-bold">
                  ${c.spent?.toLocaleString()}
                </p>
              </div>

            </div>

            {/* BUTTON */}
            <button className="mt-5 w-full border rounded-xl py-2 flex items-center justify-center gap-2">
              <FaUser /> View Details
            </button>
          </div>
        ))}

      </div>

      {/* 🔥 MODAL */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white rounded-xl p-6 w-[90%] md:w-[400px]">

            {/* AVATAR */}
            <div className="flex flex-col items-center mb-4">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold ${selectedClient.bg}`}
              >
                {selectedClient.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold mt-2">
                {selectedClient.name}
              </h2>
              <p className="text-gray-400 text-sm">
                {selectedClient.location}
              </p>
            </div>

            {/* DETAILS */}
            <div className="space-y-2 text-sm">

              <p><b>Email:</b> {selectedClient.email}</p>
              <p><b>Phone:</b> {selectedClient.phone}</p>
              <p><b>Active Projects:</b> {selectedClient.active}</p>
              <p><b>Total Projects:</b> {selectedClient.total}</p>
              <p><b>Total Spent:</b> ${selectedClient.spent?.toLocaleString()}</p>

            </div>

            {/* CLOSE */}
            <button
              onClick={() => setSelectedClient(null)}
              className="mt-5 w-full bg-blue-600 text-white py-2 rounded"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}