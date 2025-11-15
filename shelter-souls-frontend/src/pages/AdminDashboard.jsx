import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all shelters on page load
  useEffect(() => {
    fetchShelters();
  }, []);

  const fetchShelters = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/shelters", { withCredentials: true });
      setShelters(res.data.data);
    } catch (err) {
      alert("Failed to fetch shelters");
    }
    setLoading(false);
  };

  // Delete shelter function
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this shelter?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/shelters/${id}`, { withCredentials: true });
      setShelters((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-14 bg-gray-900 text-white rounded-xl p-8 shadow-2xl">
      <h1 className="text-3xl font-bold mb-6 text-blue-300">Admin Shelter Management</h1>
      {loading ? (
        <div>Loading shelters...</div>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Contact</th>
              <th>District</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shelters.map((shelter) => (
              <tr key={shelter._id} className="hover:bg-gray-800">
                <td>{shelter.name}</td>
                <td>{shelter.type}</td>
                <td>{shelter.contact}</td>
                <td>{shelter.district}</td>
                <td>
                  {/* You can add Edit functionality later */}
                  <button
                    className="text-red-400 hover:underline"
                    onClick={() => handleDelete(shelter._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
