import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";


export default function AdminAnalytics() {
  const [stats, setStats] = useState({ total: 0, active: 0, animal: 0, human: 0 });
  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/analytics", { withCredentials: true })
      .then(res => setStats(res.data.data))
      .catch(() => alert("Failed to fetch stats"));
  }, []);
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-12 bg-gradient-to-br from-gray-900 to-black min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-purple-200">Analytics</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-gray-800 rounded-xl p-8 text-center shadow-lg">
            <div className="text-lg text-gray-400">Total Shelters</div>
            <div className="text-4xl font-bold text-blue-400">{stats.total}</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-8 text-center shadow-lg">
            <div className="text-lg text-gray-400">Active</div>
            <div className="text-4xl font-bold text-green-400">{stats.active}</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-8 text-center shadow-lg">
            <div className="text-lg text-gray-400">Human</div>
            <div className="text-4xl font-bold text-yellow-400">{stats.human}</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-8 text-center shadow-lg">
            <div className="text-lg text-gray-400">Animal</div>
            <div className="text-4xl font-bold text-pink-400">{stats.animal}</div>
          </div>
        </div>
      </main>
    </div>
  );
}
