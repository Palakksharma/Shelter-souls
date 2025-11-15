// import React from "react";

// export default function ShelterCard({ shelter, onViewDetails, onContact }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
//       <h3 className="text-xl font-bold text-gray-900 mb-2">{shelter.name}</h3>
//       <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
//         {shelter.type === "human" ? "👥 Human" : "🐾 Animal"}
//       </span>
//       <p className="mt-2 text-gray-700">
//         Address: {shelter.address || "Not Available"}
//       </p>
//       <p className="text-gray-700">
//         Capacity: {shelter.capacity || "N/A"} | Occupied: {shelter.currentPopulation || "N/A"}
//       </p>
//       <p className="text-gray-700 mt-2 italic">{shelter.description || ""}</p>
//       <div className="mt-4 flex gap-3">
//         <button
//           onClick={() => onViewDetails(shelter)}
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           View Details
//         </button>
//         <button
//           onClick={() => onContact(shelter.contact)}
//           className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-100 transition"
//         >
//           Contact
//         </button>
//       </div>
//     </div>
//   );
// }
import React from "react";

export default function ShelterCard({ shelter, onViewDetails = () => {}, onContact = () => {} }) {
  // Safe fallback for missing numbers
  const capacity = typeof shelter.capacity === "number" ? shelter.capacity : 0;
  const currentPopulation = typeof shelter.currentPopulation === "number" ? shelter.currentPopulation : 0;
  const availableSpace = capacity - currentPopulation;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {shelter.name || "Unnamed Shelter"}
      </h3>
      <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
        {shelter.type === "human" ? "👥 Human" : "🐾 Animal"}
      </span>
      <p className="mt-2 text-gray-700">
        Address: {shelter.address || "Not Available"}
      </p>
      <p className="text-gray-700">
        Capacity: {capacity || "N/A"} | Occupied: {currentPopulation || "N/A"}
      </p>
      <p className="text-gray-700">
        Spaces Available: {availableSpace >= 0 ? availableSpace : "N/A"}
      </p>
      <p className="text-gray-700 mt-2 italic">
        {shelter.description || ""}
      </p>
      <div className="mt-4 flex gap-3">
        <button
          onClick={() => onViewDetails(shelter)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          View Details
        </button>
        <button
          onClick={() => onContact(shelter.contact || "N/A")}
          className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-100 transition"
        >
          Contact
        </button>
      </div>
    </div>
  );
}
