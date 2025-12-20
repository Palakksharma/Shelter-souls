// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import AdminSidebar from "../components/AdminSidebar";


// export default function AdminApprovals() {
//   const [pending, setPending] = useState([]);
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/admin/pending", { withCredentials: true })
//       .then(res => setPending(res.data.data))
//       .catch(() => alert("Failed to fetch pending shelters"));
//   }, []);
//   const approve = async (id) => {
//     await axios.post(`http://localhost:5000/api/admin/approve/${id}`, {}, { withCredentials: true });
//     setPending(pending => pending.filter(s => s._id !== id));
//   };
//   const reject = async (id) => {
//     await axios.post(`http://localhost:5000/api/admin/reject/${id}`, {}, { withCredentials: true });
//     setPending(pending => pending.filter(s => s._id !== id));
//   };
//   return (
//     <div className="flex">
//       <AdminSidebar />
//       <main className="flex-1 p-12 bg-gradient-to-br from-gray-900 to-black min-h-screen">
//         <h1 className="text-3xl font-bold mb-8 text-yellow-200">Approvals</h1>
//         <table className="w-full text-white bg-gray-800 rounded-lg overflow-hidden">
//           <thead>
//             <tr className="bg-gray-700">
//               <th className="p-3">Name</th>
//               <th>Type</th>
//               <th>Contact</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {pending.map(shelter =>
//               <tr key={shelter._id} className="border-t border-gray-700">
//                 <td className="p-3">{shelter.name}</td>
//                 <td>{shelter.type}</td>
//                 <td>{shelter.contact}</td>
//                 <td>
//                   <button className="text-green-400 mr-3 hover:underline" onClick={() => approve(shelter._id)}>Approve</button>
//                   <button className="text-red-400 hover:underline" onClick={() => reject(shelter._id)}>Reject</button>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </main>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminApprovals() {
  const [pending, setPending] = useState([]);
  const [message, setMessage] = useState("");

  const loadPending = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.get("http://localhost:5000/api/admin/pending", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPending(res.data.data || res.data || []);
    } catch (err) {
      setMessage("Failed to load pending shelters.");
    }
  };

  useEffect(() => {
    loadPending();
  }, []);

  const handleAction = async (id, action) => {
    try {
      const token = localStorage.getItem("adminToken");
      await axios.post(
        `http://localhost:5000/api/admin/${action}/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      loadPending();
    } catch (err) {
      setMessage("Action failed.");
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Pending Shelter Approvals</h1>
        <p className="text-slate-300 mb-6">
          Review and approve shelters before they appear to users.
        </p>

        {message && <p className="mb-4 text-red-400">{message}</p>}

        {pending.length === 0 ? (
          <p className="text-slate-400">No pending shelters.</p>
        ) : (
          <div className="overflow-x-auto bg-slate-900/70 rounded-xl border border-slate-700 p-4">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">District</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pending.map((s) => (
                  <tr key={s._id} className="border-t border-slate-700">
                    <td className="px-4 py-3">{s.name}</td>
                    <td className="px-4 py-3 capitalize">{s.type}</td>
                    <td className="px-4 py-3">{s.district || "N/A"}</td>
                    <td className="px-4 py-3">{s.status}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        onClick={() => handleAction(s._id, "approve")}
                        className="px-3 py-1 rounded-full bg-emerald-600 text-xs"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(s._id, "reject")}
                        className="px-3 py-1 rounded-full bg-red-600 text-xs"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
