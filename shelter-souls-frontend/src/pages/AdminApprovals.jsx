import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";


export default function AdminApprovals() {
  const [pending, setPending] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/pending", { withCredentials: true })
      .then(res => setPending(res.data.data))
      .catch(() => alert("Failed to fetch pending shelters"));
  }, []);
  const approve = async (id) => {
    await axios.post(`http://localhost:5000/api/admin/approve/${id}`, {}, { withCredentials: true });
    setPending(pending => pending.filter(s => s._id !== id));
  };
  const reject = async (id) => {
    await axios.post(`http://localhost:5000/api/admin/reject/${id}`, {}, { withCredentials: true });
    setPending(pending => pending.filter(s => s._id !== id));
  };
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-12 bg-gradient-to-br from-gray-900 to-black min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-yellow-200">Approvals</h1>
        <table className="w-full text-white bg-gray-800 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-700">
              <th className="p-3">Name</th>
              <th>Type</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pending.map(shelter =>
              <tr key={shelter._id} className="border-t border-gray-700">
                <td className="p-3">{shelter.name}</td>
                <td>{shelter.type}</td>
                <td>{shelter.contact}</td>
                <td>
                  <button className="text-green-400 mr-3 hover:underline" onClick={() => approve(shelter._id)}>Approve</button>
                  <button className="text-red-400 hover:underline" onClick={() => reject(shelter._id)}>Reject</button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
}
