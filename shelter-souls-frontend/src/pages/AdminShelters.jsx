
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function AdminShelters() {
//   const [shelters, setShelters] = useState([]);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     const fetchShelters = async () => {
//       try {
//         const token = localStorage.getItem("adminToken");
//         const res = await axios.get("http://localhost:5000/api/admin/shelters", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setShelters(res.data.data || res.data || []);
//       } catch (err) {
//         setMessage("Failed to load shelters.");
//       }
//     };
//     fetchShelters();
//   }, []);

//   return (
//     <section className="min-h-screen bg-slate-950 text-white py-10 px-4">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold mb-2">Manage Shelters</h1>
//         <p className="text-slate-300 mb-6">
//           View and manage all shelters in the system.
//         </p>

//         {message && <p className="mb-4 text-red-400">{message}</p>}

//         {shelters.length === 0 ? (
//           <p className="text-slate-400">No shelters found.</p>
//         ) : (
//           <div className="overflow-x-auto bg-slate-900/70 rounded-xl border border-slate-700 p-4">
//             <table className="min-w-full text-left text-sm">
//               <thead className="bg-slate-800">
//                 <tr>
//                   <th className="px-4 py-3">Name</th>
//                   <th className="px-4 py-3">Type</th>
//                   <th className="px-4 py-3">District</th>
//                   <th className="px-4 py-3">Capacity</th>
//                   <th className="px-4 py-3">Current</th>
//                   <th className="px-4 py-3">Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {shelters.map((s) => (
//                   <tr key={s._id} className="border-t border-slate-700">
//                     <td className="px-4 py-3">{s.name}</td>
//                     <td className="px-4 py-3 capitalize">{s.type}</td>
//                     <td className="px-4 py-3">{s.district || "N/A"}</td>
//                     <td className="px-4 py-3">{s.capacity}</td>
//                     <td className="px-4 py-3">{s.currentPopulation}</td>
//                     <td className="px-4 py-3">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs ${
//                           s.status === "approved"
//                             ? "bg-emerald-500/20 text-emerald-300"
//                             : s.status === "pending"
//                             ? "bg-yellow-500/20 text-yellow-300"
//                             : "bg-red-500/20 text-red-300"
//                         }`}
//                       >
//                         {s.status || "pending"}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminShelters() {
  const [shelters, setShelters] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchShelters = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const res = await axios.get("http://localhost:5000/api/admin/shelters", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setShelters(res.data.data || res.data || []);
      } catch (err) {
        setMessage("Failed to load shelters.");
      }
    };
    fetchShelters();
  }, []);

  return (
    <section className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Manage Shelters</h1>
        <p className="text-slate-300 mb-6">
          View all shelters with their capacity, type and status.
        </p>

        {message && <p className="mb-4 text-red-400">{message}</p>}

        {shelters.length === 0 ? (
          <p className="text-slate-400">No shelters found.</p>
        ) : (
          <div className="overflow-x-auto bg-slate-900/70 rounded-xl border border-slate-700 p-4">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">District</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Current</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {shelters.map((s) => (
                  <tr key={s._id} className="border-t border-slate-700">
                    <td className="px-4 py-3">{s.name}</td>
                    <td className="px-4 py-3 capitalize">{s.type}</td>
                    <td className="px-4 py-3">{s.district || "N/A"}</td>
                    <td className="px-4 py-3">{s.capacity}</td>
                    <td className="px-4 py-3">{s.currentPopulation}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          s.status === "approved"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : s.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-300"
                            : "bg-red-500/20 text-red-300"
                        }`}
                      >
                        {s.status || "pending"}
                      </span>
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
