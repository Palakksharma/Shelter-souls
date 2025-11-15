

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import AdminSidebar from "./components/AdminSidebar";


// export default function AdminShelters() {
//   const [shelters, setShelters] = useState([]);
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/admin/shelters", { withCredentials: true })
//       .then(res => setShelters(res.data.data))
//       .catch(() => alert("Failed to fetch shelters"));
//   }, []);
//   return (
//     <div className="flex">
//       <AdminSidebar />
//       <main className="flex-1 p-12 bg-gradient-to-br from-gray-900 to-black min-h-screen">
//         <h1 className="text-3xl font-bold mb-8 text-blue-200">All Shelters</h1>
//         <table className="w-full text-white bg-gray-800 rounded-lg overflow-hidden">
//           <thead>
//             <tr className="bg-gray-700">
//               <th className="p-3">Name</th>
//               <th>Type</th>
//               <th>Contact</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {shelters.map(shelter =>
//               <tr key={shelter._id} className="border-t border-gray-700">
//                 <td className="p-3">{shelter.name}</td>
//                 <td>{shelter.type}</td>
//                 <td>{shelter.contact}</td>
//                 <td>{shelter.status}</td>
//                 <td>
//                   <button className="text-red-400 hover:underline">Delete</button>
//                   {/* You can add edit here */}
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
import AdminSidebar from "../components/AdminSidebar";

export default function AdminShelters() {
  const [shelters, setShelters] = useState([]);

  useEffect(() => {
    // Get token from localStorage
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must log in first!");
      return;
    }
    axios.get("http://localhost:5000/api/admin/shelters", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setShelters(res.data.data))
    .catch(() => alert("Failed to fetch shelters"));
  }, []);

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-12 bg-gradient-to-br from-gray-900 to-black min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-blue-200">All Shelters</h1>
        <table className="w-full text-white bg-gray-800 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-700">
              <th className="p-3">Name</th>
              <th>Type</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shelters.map(shelter =>
              <tr key={shelter._id} className="border-t border-gray-700">
                <td className="p-3">{shelter.name}</td>
                <td>{shelter.type}</td>
                <td>{shelter.contact}</td>
                <td>{shelter.status}</td>
                <td>
                  <button className="text-red-400 hover:underline">Delete</button>
                </td>
              </tr>
            )}
            {shelters.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4">No shelters found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
}
