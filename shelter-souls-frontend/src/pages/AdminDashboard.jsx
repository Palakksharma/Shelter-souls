
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import { Bar, Pie } from "react-chartjs-2";

// // register chart.js components
// ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

// export default function AdminDashboard() {
//   const [analytics, setAnalytics] = useState({
//     total: 0,
//     active: 0,
//     animal: 0,
//     human: 0,
//   });
//   const [enrollCount, setEnrollCount] = useState(0);
//   const [enrollments, setEnrollments] = useState([]);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     const token = localStorage.getItem("adminToken");

//     const fetchData = async () => {
//       try {
//         // analytics (admin protected)
//         const resAnalytics = await axios.get(
//           "http://localhost:5000/api/admin/analytics",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         setAnalytics(resAnalytics.data.data || {});

//         // total enrollments (public)
//         const resCount = await axios.get(
//           "http://localhost:5000/api/enroll/count"
//         );
//         setEnrollCount(resCount.data.count || 0);

//         // recent enrollments (public)
//         const resEnroll = await axios.get("http://localhost:5000/api/enroll");
//         setEnrollments(resEnroll.data.data || resEnroll.data || []);
//       } catch (err) {
//         setMessage("Failed to load admin dashboard data.");
//       }
//     };

//     fetchData();
//   }, []);

//   // charts data
//   const barData = {
//     labels: ["Human Shelters", "Animal Shelters"],
//     datasets: [
//       {
//         label: "Approved Shelters",
//         data: [analytics.human || 0, analytics.animal || 0],
//         backgroundColor: ["#38bdf8", "#f97316"],
//       },
//     ],
//   };

//   const barOptions = {
//     responsive: true,
//     plugins: {
//       legend: { display: false },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: { stepSize: 1 },
//       },
//     },
//   };

//   const approved = analytics.active || 0;
//   const pendingOrOther = Math.max((analytics.total || 0) - approved, 0);

//   const pieData = {
//     labels: ["Approved", "Pending/Other"],
//     datasets: [
//       {
//         data: [approved, pendingOrOther],
//         backgroundColor: ["#22c55e", "#eab308"],
//       },
//     ],
//   };

//   const pieOptions = {
//     responsive: true,
//     plugins: {
//       legend: { position: "bottom" },
//     },
//   };

//   return (
//     <section className="min-h-screen bg-slate-950 text-white py-10 px-4">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl md:text-4xl font-bold mb-2">
//           Admin Control Center
//         </h1>
//         <p className="text-slate-300 mb-6">
//           Monitor shelters and victim enrollments in real time.
//         </p>

//         {message && (
//           <p className="mb-4 text-red-400 font-semibold">{message}</p>
//         )}

//         {/* Metric cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
//           <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
//             <p className="text-sm text-slate-400">Total Shelters</p>
//             <p className="text-2xl font-bold mt-1">{analytics.total}</p>
//           </div>
//           <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
//             <p className="text-sm text-slate-400">Approved Shelters</p>
//             <p className="text-2xl font-bold mt-1">{analytics.active}</p>
//           </div>
//           <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
//             <p className="text-sm text-slate-400">Human Shelters</p>
//             <p className="text-2xl font-bold mt-1">{analytics.human}</p>
//           </div>
//           <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
//             <p className="text-sm text-slate-400">Total Enrollments</p>
//             <p className="text-2xl font-bold mt-1">{enrollCount}</p>
//           </div>
//         </div>

//         {/* Charts row */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//           <div className="bg-slate-900/70 rounded-xl border border-slate-700 p-4">
//             <h2 className="text-lg font-semibold mb-3">
//               Approved Shelters by Type
//             </h2>
//             <Bar data={barData} options={barOptions} />
//           </div>
//           <div className="bg-slate-900/70 rounded-xl border border-slate-700 p-4">
//             <h2 className="text-lg font-semibold mb-3">
//               Shelter Approval Status
//             </h2>
//             <Pie data={pieData} options={pieOptions} />
//           </div>
//         </div>

//         {/* Recent enrollments table */}
//         <div className="bg-slate-900/70 rounded-xl border border-slate-700 p-4">
//           <h2 className="text-xl font-semibold mb-4">
//             Recent Help Requests
//           </h2>
//           {enrollments.length === 0 ? (
//             <p className="text-slate-400">No enrollments yet.</p>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full text-left text-sm">
//                 <thead className="bg-slate-800">
//                   <tr>
//                     <th className="px-4 py-3">Name</th>
//                     <th className="px-4 py-3">Email</th>
//                     <th className="px-4 py-3">Address</th>
//                     <th className="px-4 py-3">Status</th>
//                     <th className="px-4 py-3">Created</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {enrollments.map((e) => (
//                     <tr key={e._id} className="border-t border-slate-700">
//                       <td className="px-4 py-3">{e.name}</td>
//                       <td className="px-4 py-3">{e.email}</td>
//                       <td className="px-4 py-3 max-w-xs truncate">
//                         {e.liveAddress || "N/A"}
//                       </td>
//                       <td className="px-4 py-3 capitalize">
//                         {e.status || "pending"}
//                       </td>
//                       <td className="px-4 py-3 text-xs text-slate-400">
//                         {e.createdAt
//                           ? new Date(e.createdAt).toLocaleString()
//                           : ""}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";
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

// register chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState({
    total: 0,
    active: 0,
    animal: 0,
    human: 0,
  });
  const [enrollCount, setEnrollCount] = useState(0);
  const [enrollments, setEnrollments] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    const fetchData = async () => {
      try {
        // analytics (admin protected)
        const resAnalytics = await axios.get(
          "http://localhost:5000/api/admin/analytics",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setAnalytics(resAnalytics.data.data || {});

        // total enrollments (public)
        const resCount = await axios.get(
          "http://localhost:5000/api/enroll/count"
        );
        setEnrollCount(resCount.data.count || 0);

        // recent enrollments (public)
        const resEnroll = await axios.get("http://localhost:5000/api/enroll");
        setEnrollments(resEnroll.data.data || resEnroll.data || []);
      } catch (err) {
        setMessage("Failed to load admin dashboard data.");
      }
    };

    fetchData();
  }, []);

  // charts data
  const barData = {
    labels: ["Human Shelters", "Animal Shelters"],
    datasets: [
      {
        label: "Approved Shelters",
        data: [analytics.human || 0, analytics.animal || 0],
        backgroundColor: ["#38bdf8", "#f97316"],
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  const approved = analytics.active || 0;
  const pendingOrOther = Math.max((analytics.total || 0) - approved, 0);

  const pieData = {
    labels: ["Approved", "Pending/Other"],
    datasets: [
      {
        data: [approved, pendingOrOther],
        backgroundColor: ["#22c55e", "#eab308"],
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
    maintainAspectRatio: false,
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Admin Control Center
        </h1>
        <p className="text-slate-300 mb-6">
          Monitor shelters and victim enrollments in real time.
        </p>

        {message && (
          <p className="mb-4 text-red-400 font-semibold">{message}</p>
        )}

        {/* Metric cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
            <p className="text-sm text-slate-400">Total Shelters</p>
            <p className="text-2xl font-bold mt-1">{analytics.total}</p>
          </div>
          <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
            <p className="text-sm text-slate-400">Approved Shelters</p>
            <p className="text-2xl font-bold mt-1">{analytics.active}</p>
          </div>
          <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
            <p className="text-sm text-slate-400">Human Shelters</p>
            <p className="text-2xl font-bold mt-1">{analytics.human}</p>
          </div>
          <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
            <p className="text-sm text-slate-400">Total Enrollments</p>
            <p className="text-2xl font-bold mt-1">{enrollCount}</p>
          </div>
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-900/70 rounded-xl border border-slate-700 p-4">
            <h2 className="text-lg font-semibold mb-3">
              Approved Shelters by Type
            </h2>
            <Bar data={barData} options={barOptions} />
          </div>
          <div className="bg-slate-900/70 rounded-xl border border-slate-700 p-4 flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-3">
              Shelter Approval Status
            </h2>
            <div className="w-48 h-48 md:w-56 md:h-56">
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>
        </div>

        {/* Recent enrollments table */}
        <div className="bg-slate-900/70 rounded-xl border border-slate-700 p-4">
          <h2 className="text-xl font-semibold mb-4">
            Recent Help Requests
          </h2>
          {enrollments.length === 0 ? (
            <p className="text-slate-400">No enrollments yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-800">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Address</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map((e) => (
                    <tr key={e._id} className="border-t border-slate-700">
                      <td className="px-4 py-3">{e.name}</td>
                      <td className="px-4 py-3">{e.email}</td>
                      <td className="px-4 py-3 max-w-xs truncate">
                        {e.liveAddress || "N/A"}
                      </td>
                      <td className="px-4 py-3 capitalize">
                        {e.status || "pending"}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-400">
                        {e.createdAt
                          ? new Date(e.createdAt).toLocaleString()
                          : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
