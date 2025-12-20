// import React, { useState, useEffect } from "react";
// import axios from "axios";

// export default function Enroll() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [liveAddress, setLiveAddress] = useState("");
//   const [count, setCount] = useState(0);
//   const [message, setMessage] = useState("");

//   // Fetch total enrollment count
//   useEffect(() => {
//     axios.get("/api/enroll/count")
//       .then(res => setCount(res.data.count))
//       .catch(() => setCount(0));
//   }, []);

//   // Automatically get user's live location and convert to address
//   useEffect(() => {
//     if (!navigator.geolocation) {
//       setLiveAddress("Geolocation not supported by your browser");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         // Use Nominatim reverse geocoding
//         axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
//           .then(response => {
//             if (response.data && response.data.display_name) {
//               setLiveAddress(response.data.display_name);
//             } else {
//               setLiveAddress("Address not found");
//             }
//           })
//           .catch(() => {
//             setLiveAddress("Error fetching address");
//           });
//       },
//       () => setLiveAddress("Unable to retrieve your location")
//     );
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     try {
//       await axios.post("/api/enroll", { name, email, liveAddress });
//       setName("");
//       setEmail("");
//       setLiveAddress("");
//       setMessage("Successfully enrolled!");
//       const res = await axios.get("/api/enroll/count");
//       setCount(res.data.count);
//     } catch {
//       setMessage("Enrollment failed. Try again.");
//     }
//   };

//   return (
//     <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#172034] to-[#191d23] p-0">
//       <div className="max-w-xl w-full mx-auto text-center py-10 px-6 md:px-10 backdrop-blur-md rounded-xl shadow-lg bg-white/10 border border-white/20">
//         <div className="inline-block mb-6 px-6 py-2 rounded-full bg-blue-700/90 text-white font-semibold shadow text-base tracking-wide">
//           🛡️ Helping People Find Safety
//         </div>
//         <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-indigo-500 to-pink-400 bg-clip-text text-transparent mb-4 leading-tight">
//           Enroll for <span className="text-white">Shelter Souls</span>
//         </h1>
//         <div className="mb-6">
//           <span className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-blue-600 text-white font-bold shadow-lg tracking-wide text-lg">
//             Total Enrolled: {count}
//           </span>
//         </div>
//         <h2 className="text-2xl font-semibold text-gray-200 mb-4 border-b-2 border-blue-400 mx-auto w-3/4 pb-3">
//           Find Safe Haven
//         </h2>
//         <p className="mb-6 text-gray-300 text-lg">
//           Connect with support services, nearby shelters, and compassionate care.
//         </p>
//         {message && (
//           <div className="mb-2 py-2 rounded text-white font-semibold" style={{ background: message.includes("failed") ? "#e53e3e" : "#3182ce" }}>
//             {message}
//           </div>
//         )}
//         <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-4">
//           <input
//             className="w-full px-4 py-3 rounded-md border border-blue-500 bg-white/90 focus:outline-none text-lg"
//             type="text"
//             placeholder="Enter Your Name"
//             required
//             value={name}
//             onChange={e => setName(e.target.value)}
//           />
//           <input
//             className="w-full px-4 py-3 rounded-md border border-blue-500 bg-white/90 focus:outline-none text-lg"
//             type="email"
//             placeholder="Enter Your Email"
//             required
//             value={email}
//             onChange={e => setEmail(e.target.value)}
//           />
//           <textarea
//             className="w-full px-4 py-3 rounded-md border border-blue-500 bg-white/90 focus:outline-none text-lg"
//             placeholder="Live Address"
//             value={liveAddress}
//             readOnly
//           />
//           <button
//             type="submit"
//             className="w-full py-4 rounded-full font-bold text-lg bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition"
//           >
//             🔒 Enroll Now
//           </button>
//         </form>
//         <div className="mt-8 flex items-center justify-center gap-6">
//           <span className="w-8 h-8 bg-blue-600 rounded-full inline-block"></span>
//           <span className="w-8 h-8 bg-pink-500 rounded-full inline-block"></span>
//           <span className="w-8 h-8 bg-indigo-700 rounded-full inline-block"></span>
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Enroll() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [liveAddress, setLiveAddress] = useState("");
  const [coords, setCoords] = useState(null);
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Fetch total enrollment count
  useEffect(() => {
    axios
      .get("/api/enroll/count")
      .then((res) => setCount(res.data.count))
      .catch(() => setCount(0));
  }, []);

  // Automatically get user's live location and convert to address
  useEffect(() => {
    if (!navigator.geolocation) {
      setLiveAddress("Geolocation not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });

        axios
          .get(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          )
          .then((response) => {
            if (response.data && response.data.display_name) {
              setLiveAddress(response.data.display_name);
            } else {
              setLiveAddress("Address not found");
            }
          })
          .catch(() => {
            setLiveAddress("Error fetching address");
          });
      },
      () => setLiveAddress("Unable to retrieve your location")
    );
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!coords) {
      setMessage("Location not available. Please allow location access.");
      return;
    }

    try {
      await axios.post("/api/enroll", {
        name,
        email,
        liveAddress,
        lat: coords.latitude,
        lon: coords.longitude,
      });

      // Redirect to recommended shelters page with coords in URL
      navigate(
        `/recommended-shelters?lat=${coords.latitude}&lon=${coords.longitude}`
      );
    } catch {
      setMessage("Enrollment failed. Try again.");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#172034] to-[#191d23] p-0">
      <div className="max-w-xl w/full mx-auto text-center py-10 px-6 md:px-10 backdrop-blur-md rounded-xl shadow-lg bg-white/10 border border-white/20">
        <div className="inline-block mb-6 px-6 py-2 rounded-full bg-blue-700/90 text-white font-semibold shadow text-base tracking-wide">
          🛡️ Helping People Find Safety
        </div>

        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-indigo-500 to-pink-400 bg-clip-text text-transparent mb-4 leading-tight">
          Enroll for <span className="text-white">Shelter Souls</span>
        </h1>

        <div className="mb-6">
          <span className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-blue-600 text-white font-bold shadow-lg tracking-wide text-lg">
            Total Enrolled: {count}
          </span>
        </div>

        <h2 className="text-2xl font-semibold text-gray-200 mb-4 border-b-2 border-blue-400 mx-auto w-3/4 pb-3">
          Find Safe Haven
        </h2>

        <p className="mb-6 text-gray-300 text-lg">
          Connect with support services, nearby shelters, and compassionate care.
        </p>

        {message && (
          <div
            className="mb-2 py-2 rounded text-white font-semibold"
            style={{
              background: message.includes("failed")
                ? "#e53e3e"
                : "#3182ce",
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-4">
          <input
            className="w-full px-4 py-3 rounded-md border border-blue-500 bg-white/90 focus:outline-none text-lg"
            type="text"
            placeholder="Enter Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full px-4 py-3 rounded-md border border-blue-500 bg-white/90 focus:outline-none text-lg"
            type="email"
            placeholder="Enter Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <textarea
            className="w-full px-4 py-3 rounded-md border border-blue-500 bg-white/90 focus:outline-none text-lg"
            placeholder="Live Address (auto-detected from your location)"
            value={liveAddress}
            readOnly
          />

          <button
            type="submit"
            className="w-full py-4 rounded-full font-bold text-lg bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition"
          >
            🔒 Enroll Now
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-6">
          <span className="w-8 h-8 bg-blue-600 rounded-full inline-block"></span>
          <span className="w-8 h-8 bg-pink-500 rounded-full inline-block"></span>
          <span className="w-8 h-8 bg-indigo-700 rounded-full inline-block"></span>
        </div>
      </div>
    </section>
  );
}
