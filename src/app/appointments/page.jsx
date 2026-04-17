"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AppointmentPage() {
  const [appointments, setAppointments] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState("month");

  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    color: "bg-blue-500",
  });

  // LOAD DATA
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/data.json");
        const data = await res.json();
        setAppointments(data.appointments || []);
      } catch (err) {
        console.log(err);
      }
    };
    load();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const todayStr = new Date().toISOString().split("T")[0];

  const getByDate = (dateStr) =>
    appointments.filter((a) => a.date === dateStr);

  const monthApts = appointments.filter((a) => {
    const d = new Date(a.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const upcoming = [...appointments]
    .filter((a) => a.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  // ADD APPOINTMENT
  const handleAdd = () => {
    if (!form.title || !form.date || !form.time) {
      toast.error("Please fill all fields");
      return;
    }

    setAppointments([
      ...appointments,
      {
        ...form,
      },
    ]);

    setForm({
      title: "",
      date: "",
      time: "",
      color: "bg-blue-500",
    });

    setOpen(false);

    toast.success("Appointment added successfully");
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Appointments</h1>
          <p className="text-gray-500">Manage your schedule</p>
        </div>

        <div className="flex gap-2 items-center">

          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Add Appointment
          </button>

          <button
            onClick={() => setView("month")}
            className={`px-4 py-1 rounded ${
              view === "month" ? "bg-white shadow" : "bg-gray-200"
            }`}
          >
            Month
          </button>

          <button
            onClick={() => setView("list")}
            className={`px-4 py-1 rounded ${
              view === "list" ? "bg-white shadow" : "bg-gray-200"
            }`}
          >
            List
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* CALENDAR */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">

          <div className="flex justify-between mb-4">
            <button onClick={() => setCurrentDate(new Date(year, month - 1))}>
              ⬅
            </button>

            <h2 className="font-bold text-xl">
              {currentDate.toLocaleString("default", {
                month: "long",
                year: "numeric",
              })}
            </h2>

            <button onClick={() => setCurrentDate(new Date(year, month + 1))}>
              ➡
            </button>
          </div>

          {view === "month" ? (
            <div className="grid grid-cols-7 gap-2 text-sm">

              {[...Array(firstDay)].map((_, i) => (
                <div key={i}></div>
              ))}

              {[...Array(daysInMonth)].map((_, i) => {
                const day = i + 1;

                const dateStr = `${year}-${String(month + 1).padStart(
                  2,
                  "0"
                )}-${String(day).padStart(2, "0")}`;

                const dayApts = getByDate(dateStr);
                const isToday = dateStr === todayStr;

                return (
                  <div
                    key={i}
                    className={`p-2 rounded border h-24 ${
                      isToday ? "bg-blue-50" : "bg-gray-50"
                    }`}
                  >
                    <div className="text-xs font-bold">{day}</div>

                    {dayApts.map((a, idx) => (
                      <div
                        key={idx}
                        className={`text-[10px] text-white px-1 mt-1 rounded ${a.color}`}
                      >
                        {a.time} {a.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {monthApts.map((a, i) => (
                <div
                  key={i}
                  className="p-3 bg-gray-50 rounded border flex justify-between"
                >
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-xs text-gray-500">{a.date}</p>
                  </div>
                  <span className="text-blue-600">{a.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* UPCOMING */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold mb-4">Upcoming</h3>

          {upcoming.map((a, i) => (
            <div key={i} className="mb-3 border-b pb-2">
              <p className="font-semibold text-sm">{a.title}</p>
              <p className="text-xs text-gray-400">
                {a.date} • {a.time}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-80">

            <h2 className="text-lg font-bold mb-3">
              Add Appointment
            </h2>

            <input
              placeholder="Title"
              className="border p-2 w-full mb-2"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <input
              type="date"
              className="border p-2 w-full mb-2"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <input
              type="time"
              className="border p-2 w-full mb-2"
              value={form.time}
              onChange={(e) =>
                setForm({ ...form, time: e.target.value })
              }
            />

            <button
              onClick={handleAdd}
              className="bg-blue-600 text-white w-full py-2 rounded"
            >
              Save
            </button>

            <button
              onClick={() => setOpen(false)}
              className="mt-2 w-full text-gray-500"
            >
              Cancel
            </button>

          </div>
        </div>
      )}

    </div>
  );
}