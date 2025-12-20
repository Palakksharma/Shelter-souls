
// import React, { useState } from "react";

// export default function ShelterCard({ shelter, onViewDetails = () => {} }) {
//   const [showContact, setShowContact] = useState(false);

//   const capacity = shelter && !isNaN(Number(shelter.capacity)) ? Number(shelter.capacity) : null;
//   const currentPopulation = shelter && !isNaN(Number(shelter.currentPopulation)) ? Number(shelter.currentPopulation) : null;
//   const availableSpace = capacity !== null && currentPopulation !== null ? capacity - currentPopulation : null;

//   const safeType = shelter.type ? shelter.type.trim().toLowerCase() : "";
//   const isHuman = safeType === "human";
//   const typeLabel = isHuman ? "👥 Human" : "🐾 Animal";
//   const badgeBg = isHuman ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700";

//   console.log("Rendering ShelterCard for:", shelter.name);
//   console.log("Current showContact state:", showContact);

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
//       <h3 className="text-xl font-bold text-gray-900 mb-2">{shelter.name || "Unnamed Shelter"}</h3>
//       <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${badgeBg}`}>{typeLabel}</span>
//       <p className="mt-2 text-gray-700">Address: {shelter.address || "Not Available"}</p>
//       <p className="text-gray-700">
//         Capacity: {capacity !== null ? capacity : "N/A"} | Occupied: {currentPopulation !== null ? currentPopulation : "N/A"}
//       </p>
//       <p className="text-gray-700">Spaces Available: {availableSpace !== null ? availableSpace : "N/A"}</p>
//       <p className="text-gray-700 mt-2 italic">{shelter.description || ""}</p>
//       <div className="mt-4 flex gap-3">
//         <button
//           onClick={() => {
//             console.log("View Details clicked for", shelter.name);
//             onViewDetails(shelter);
//           }}
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           View Details
//         </button>
//         <button
//           onClick={() => {
//             console.log("Contact clicked for", shelter.name);
//             setShowContact(true);
//           }}
//           className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-100 transition"
//         >
//           Contact
//         </button>
//       </div>
//       {showContact && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
//           <div className="bg-white p-6 rounded-lg shadow-lg max-w-xs w-full">
//             <h4 className="text-lg font-bold mb-2">Contact Number</h4>
//             <p className="mb-4">{shelter.contactPhone || "Not Available"}</p>
//             <button
//               className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//               onClick={() => {
//                 console.log("Close modal clicked for", shelter.name);
//                 setShowContact(false);
//               }}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useState } from "react";

export default function TestToggle() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <div style={{border:"1px solid black", padding:"10px", marginTop:"10px"}}>Content shown</div>}
    </div>
  );
}

