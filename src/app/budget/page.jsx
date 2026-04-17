"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function BudgetPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/data.json");
      const data = await res.json();
      setProjects(data.projects || []);
    };

    load();
  }, []);

  const totalBudget = projects.reduce((a, b) => a + (b.budget || 0), 0);
  const totalSpent = projects.reduce((a, b) => a + (b.spent || 0), 0);
  const remaining = totalBudget - totalSpent;

  const spentPercent = totalBudget
    ? (totalSpent / totalBudget) * 100
    : 0;

  // BAR DATA
  const barData = {
    labels: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
    datasets: [
      {
        label: "Expenses",
        data: [12000, 19000, 15000, 22000, 18000, 24000],
        backgroundColor: "#3b82f6",
      },
    ],
  };

  // PIE DATA
  const pieData = {
    labels: ["Furniture", "Materials", "Labor", "Decor", "Other"],
    datasets: [
      {
        data: [30, 25, 20, 15, 10],
        backgroundColor: [
          "#3b82f6",
          "#8b5cf6",
          "#10b981",
          "#f59e0b",
          "#ef4444",
        ],
      },
    ],
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen container mx-auto">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Budget & Expenses</h1>
        <p className="text-gray-500">
          Track and manage project budgets
        </p>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-3xl font-bold">
            ${totalBudget.toLocaleString()}
          </h2>
          <p className="text-gray-500">Total Budget</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-3xl font-bold">
            ${totalSpent.toLocaleString()}
          </h2>
          <p className="text-gray-500">
            Total Spent ({spentPercent.toFixed(1)}%)
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-3xl font-bold">
            ${remaining.toLocaleString()}
          </h2>
          <p className="text-gray-500">Remaining Budget</p>
        </div>

      </div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* BAR CHART */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Monthly Expenses
          </h2>

          <Bar data={barData} />
        </div>

        {/* PIE CHART */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Expense Categories
          </h2>

          <Pie data={pieData} />
        </div>

      </div>

    </div>
  );
}