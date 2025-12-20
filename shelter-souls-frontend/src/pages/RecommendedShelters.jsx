import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

export default function RecommendedShelters() {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const lat = params.get("lat");
  const lon = params.get("lon");

  useEffect(() => {
    if (!lat || !lon) {
      setMessage("Location missing. Please enroll again.");
      setLoading(false);
      return;
    }

    const fetchRecommended = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/shelters/recommend?latitude=${lat}&longitude=${lon}&type=human`
        );
        const data = res.data.data || res.data;
        setShelters(data);
      } catch (err) {
        setMessage("Failed to load recommended shelters.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecommended();
  }, [lat, lon]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        Loading recommended shelters...
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Recommended Shelters Near You
        </h1>
        <p className="text-slate-300 mb-6">
          Based on your current location and shelter capacity, these are the safest nearby options.
        </p>

        {message && <p className="text-red-400 mb-4">{message}</p>}

        {shelters.length === 0 ? (
          <p>No shelters found near your location.</p>
        ) : (
          <div className="space-y-4">
            {shelters.map((shelter) => (
              <div
                key={shelter._id}
                className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 flex flex-col md:flex-row justify-between gap-3"
              >
                <div>
                  <h2 className="text-xl font-semibold">
                    {shelter.name || "Shelter"}
                  </h2>
                  <p className="text-slate-300">
                    {shelter.address || "Address not available"}
                  </p>
                  <p className="text-slate-400 text-sm mt-1">
                    Type: {shelter.type || "N/A"} | District:{" "}
                    {shelter.district || "N/A"}
                  </p>
                  {typeof shelter.availableSpace === "number" && (
                    <p className="text-emerald-400 text-sm mt-1">
                      Available beds: {shelter.availableSpace}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  {shelter.contactPhone && (
                    <a
                      href={`tel:${shelter.contactPhone}`}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold text-white text-center"
                    >
                      Call Shelter
                    </a>
                  )}
                  {shelter.location?.coordinates && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${shelter.location.coordinates[1]},${shelter.location.coordinates[0]}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg border border-sky-500 text-sky-300 hover:bg-sky-900/40 text-sm font-semibold text-center"
                    >
                      Open in Google Maps
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
