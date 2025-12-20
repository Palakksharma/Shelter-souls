
import React, { useEffect, useState } from "react";
import axios from "axios";

function ShelterList() {
  const [shelters, setShelters] = useState([]);
  const [filterType, setFilterType] = useState("human");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/shelters/recommend?latitude=30.9&longitude=75.85&type=${filterType}`)
      .then((response) => {
        setShelters(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching shelters:", error);
      });
  }, [filterType]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Filtered Shelters ({filterType})</h2>

      <div>
        <button onClick={() => setFilterType("human")}>Human</button>
        <button onClick={() => setFilterType("animal")}>Animal</button>
      </div>

      {shelters.length === 0 ? (
        <p>No shelters found.</p>
      ) : (
        <ul>
          {shelters.map((shelter) => (
            <li key={shelter._id}>
              <strong>{shelter.name}</strong> — {shelter.address || "No address available"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShelterList;
