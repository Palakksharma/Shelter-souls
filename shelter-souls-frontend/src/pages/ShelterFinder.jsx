
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const API_URL = "http://localhost:5000/api/shelters";

// export default function ShelterFinder() {
//   const [shelters, setShelters] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [filterType, setFilterType] = useState("all");
//   const [userLocation, setUserLocation] = useState(null);
//   const [allNearby, setAllNearby] = useState([]);

//   useEffect(() => {
//     getAllShelters();
//   }, []);

//   // Fetch all shelters and apply filter
//   const getAllShelters = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(API_URL);
//       let data = res.data.data || res.data;
//       // Only filter by type if NOT 'all'
//       if (filterType !== "all") {
//         data = data.filter((s) => s.type === filterType);
//       }
//       setShelters(data);
//       setAllNearby([]); // clear nearby on full fetch
//     } catch (error) {
//       alert("Error fetching shelters");
//     }
//     setLoading(false);
//   };

//   // Get user's current location and fetch all nearby, filtered after by type if chosen
//   const getUserLocation = () => {
//     setLoading(true);
//     if (!navigator.geolocation) {
//       alert("Geolocation is not supported by your browser");
//       setLoading(false);
//       return;
//     }
//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const loc = {
//           latitude: position.coords.latitude,
//           longitude: position.coords.longitude
//         };
//         setUserLocation(loc);
//         try {
//           const res = await axios.get(`${API_URL}/nearby`, {
//             params: { longitude: loc.longitude, latitude: loc.latitude, maxDistance: 50000 }
//           });
//           setAllNearby(res.data.data || res.data);
//           // Apply filter if needed, or show all nearby
//           setShelters(
//             filterType === "all"
//               ? res.data.data || res.data
//               : (res.data.data || res.data).filter((s) => s.type === filterType)
//           );
//         } catch (error) {
//           alert("Error fetching nearby shelters");
//         }
//         setLoading(false);
//       },
//       () => {
//         alert("Please enable location services");
//         setLoading(false);
//       }
//     );
//   };

//   // Handle dropdown filter apply (works for both all and nearby)
//   useEffect(() => {
//     // Use last nearby if exists, otherwise all shelters
//     if (allNearby.length > 0) {
//       setShelters(
//         filterType === "all"
//           ? allNearby
//           : allNearby.filter((s) => s.type === filterType)
//       );
//     } else {
//       getAllShelters();
//     }
//     // eslint-disable-next-line
//   }, [filterType]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-24 pb-16 px-6">
//       <div className="container mx-auto max-w-7xl">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
//             🏠 Find Shelter Near You
//           </h1>
//           <p className="text-xl text-gray-600">
//             Access verified shelters with real-time data from Punjab
//           </p>
//         </div>

//         <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">Shelter Type</label>
//               <select
//                 value={filterType}
//                 onChange={(e) => setFilterType(e.target.value)}
//                 className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
//               >
//                 <option value="all">All Shelters</option>
//                 <option value="human">👥 Human Shelters</option>
//                 <option value="animal">🐾 Animal Shelters</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">Your Location</label>
//               <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-700">
//                 {userLocation ? (
//                   <span className="flex items-center">
//                     <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
//                     Location Detected
//                   </span>
//                 ) : (
//                   <span className="text-gray-500">Not detected</span>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <button
//               onClick={getUserLocation}
//               disabled={loading}
//               className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "🔄 Searching..." : "📍 Find Nearby Shelters"}
//             </button>
//             <button
//               onClick={getAllShelters}
//               disabled={loading}
//               className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "🔄 Loading..." : "🗺️ Show All Shelters"}
//             </button>
//           </div>
//         </div>

//         {loading ? (
//           <div className="text-center py-20">
//             <div className="inline-block w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//             <p className="mt-4 text-gray-600 text-lg">Fetching shelters...</p>
//           </div>
//         ) : shelters.length > 0 ? (
//           <>
//             <div className="mb-6 text-center">
//               <p className="text-lg text-gray-700">
//                 Found <span className="font-bold text-blue-600">{shelters.length}</span> shelter{shelters.length !== 1 ? "s" : ""}
//               </p>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {shelters.map((shelter) => (
//                 <ShelterCard key={shelter._id} shelter={shelter} />
//               ))}
//             </div>
//           </>
//         ) : (
//           <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
//             <div className="text-6xl mb-4">🏠</div>
//             <p className="text-2xl font-semibold text-gray-700 mb-2">No shelters found</p>
//             <p className="text-gray-500">Try adjusting your filters</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// function ShelterCard({ shelter }) {
//   const availableSpace = shelter.capacity - shelter.currentPopulation;
//   const availabilityPercentage = (availableSpace / shelter.capacity) * 100;

//   return (
//     <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
//       <div
//         className={`h-2 ${
//           availabilityPercentage > 50
//             ? "bg-green-500"
//             : availabilityPercentage > 20
//             ? "bg-yellow-500"
//             : "bg-red-500"
//         }`}
//       ></div>

//       <div className="p-6">
//         <div className="mb-4">
//           <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
//             {shelter.name}
//           </h3>
//           <span
//             className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
//               shelter.type === "human" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
//             }`}
//           >
//             {shelter.type === "human" ? "👥 Human" : "🐾 Animal"}
//           </span>
//         </div>

//         <div className="space-y-3 mb-4">
//           <div className="flex items-start text-gray-600">
//             <span className="mr-2 text-lg">📍</span>
//             <span className="text-sm flex-1">
//               {shelter.address}, {shelter.district}
//             </span>
//           </div>

//           <div className="flex items-center text-gray-600">
//             <span className="mr-2 text-lg">👥</span>
//             <span className="text-sm">
//               <span className="font-semibold">{availableSpace}</span> spaces available{" "}
//               <span className="text-gray-400">
//                 ({shelter.currentPopulation}/{shelter.capacity})
//               </span>
//             </span>
//           </div>

//           {shelter.contact && (
//             <div className="flex items-center text-gray-600">
//               <span className="mr-2 text-lg">📞</span>
//               <span className="text-sm">{shelter.contact}</span>
//             </div>
//           )}

//           {shelter.openHours && (
//             <div className="flex items-center text-gray-600">
//               <span className="mr-2 text-lg">🕐</span>
//               <span className="text-sm">{shelter.openHours}</span>
//             </div>
//           )}
//         </div>

//         {shelter.description && (
//           <p className="text-sm text-gray-600 mb-4 italic">{shelter.description}</p>
//         )}

//         <div className="grid grid-cols-2 gap-3">
//           <button className="py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition text-sm">
//             View Details
//           </button>
//           <button className="py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition text-sm">
//             Contact
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/shelters";

export default function ShelterFinder() {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState("all");
  const [userLocation, setUserLocation] = useState(null);
  const [allNearby, setAllNearby] = useState([]);

  useEffect(() => {
    getAllShelters();
  }, []);

  // Fetch all shelters and apply filter; keeps all shelters if "all"
  const getAllShelters = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      let data = res.data.data || res.data;
      if (filterType !== "all") {
        data = data.filter((s) => s.type === filterType);
      }
      setShelters(data);
      setAllNearby([]);
    } catch (error) {
      alert("Error fetching shelters");
    }
    setLoading(false);
  };

  // Get user location, fetch nearby shelters. Apply filter afterwards.
  const getUserLocation = () => {
    setLoading(true);
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const loc = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setUserLocation(loc);
        try {
          const res = await axios.get(`${API_URL}/nearby`, {
            params: { longitude: loc.longitude, latitude: loc.latitude, maxDistance: 50000 },
          });
          const nearbyData = res.data.data || res.data;
          setAllNearby(nearbyData);
          const filteredNearby = filterType === "all" ? nearbyData : nearbyData.filter((s) => s.type === filterType);
          setShelters(filteredNearby);
        } catch (error) {
          alert("Error fetching nearby shelters");
        }
        setLoading(false);
      },
      () => {
        alert("Please enable location services");
        setLoading(false);
      }
    );
  };

  // AI Recommendation fetch
  const getSmartRecommendations = async () => {
    if (!userLocation) {
      alert("Please enable location services first.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/recommend`, {
        params: {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          type: filterType !== "all" ? filterType : "human",
        },
      });
      setShelters(res.data.data || []);
    } catch (error) {
      alert("Error getting AI recommendations");
    }
    setLoading(false);
  };

  // Filter control
  useEffect(() => {
    if (allNearby.length > 0) {
      const filteredNearby = filterType === "all" ? allNearby : allNearby.filter((s) => s.type === filterType);
      setShelters(filteredNearby);
    } else {
      getAllShelters();
    }
    // eslint-disable-next-line
  }, [filterType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">🏠 Find Shelter Near You</h1>
          <p className="text-xl text-gray-600">Access verified shelters with real-time data from Punjab</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Shelter Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
              >
                <option value="all">All Shelters</option>
                <option value="human">👥 Human Shelters</option>
                <option value="animal">🐾 Animal Shelters</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Location</label>
              <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-700">
                {userLocation ? (
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" /> Location Detected
                  </span>
                ) : (
                  <span className="text-gray-500">Not detected</span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={getUserLocation}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "🔄 Searching..." : "📍 Find Nearby Shelters"}
            </button>
            <button
              onClick={getAllShelters}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "🔄 Loading..." : "🗺️ Show All Shelters"}
            </button>
            <button
              onClick={getSmartRecommendations}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "🔄 Getting AI Recommendations..." : "🤖 AI: Best Shelters Near Me"}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 text-lg">Fetching shelters...</p>
          </div>
        ) : shelters.length > 0 ? (
          <>
            <div className="mb-6 text-center">
              <p className="text-lg text-gray-700">
                Found <span className="font-bold text-blue-600">{shelters.length}</span>
                {" "}
                shelter{shelters.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shelters.map((shelter) => (
                <ShelterCard key={shelter._id} shelter={shelter} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">🏠</div>
            <p className="text-2xl font-semibold text-gray-700 mb-2">No shelters found</p>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ShelterCard({ shelter }) {
  const availableSpace = shelter.capacity - shelter.currentPopulation;
  const availabilityPercentage = (availableSpace / shelter.capacity) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div
        className={`h-2 ${
          availabilityPercentage > 50
            ? "bg-green-500"
            : availabilityPercentage > 20
            ? "bg-yellow-500"
            : "bg-red-500"
        }`}
      ></div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
            {shelter.name}
          </h3>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
              shelter.type === "human" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
            }`}
          >
            {shelter.type === "human" ? "👥 Human" : "🐾 Animal"}
          </span>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-start text-gray-600">
            <span className="mr-2 text-lg">📍</span>
            <span className="text-sm flex-1">
              {shelter.address}, {shelter.district}
            </span>
          </div>

          <div className="flex items-center text-gray-600">
            <span className="mr-2 text-lg">👥</span>
            <span className="text-sm">
              <span className="font-semibold">{availableSpace}</span>
              {" "}
              spaces available{" "}
              <span className="text-gray-400">({shelter.currentPopulation}/{shelter.capacity})</span>
            </span>
          </div>

          {shelter.contact && (
            <div className="flex items-center text-gray-600">
              <span className="mr-2 text-lg">📞</span>
              <span className="text-sm">{shelter.contact}</span>
            </div>
          )}

          {shelter.openHours && (
            <div className="flex items-center text-gray-600">
              <span className="mr-2 text-lg">🕐</span>
              <span className="text-sm">{shelter.openHours}</span>
            </div>
          )}
        </div>

        {shelter.description && (
          <p className="text-sm text-gray-600 mb-4 italic">{shelter.description}</p>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button className="py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition text-sm">
            View Details
          </button>
          <button className="py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition text-sm">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}
