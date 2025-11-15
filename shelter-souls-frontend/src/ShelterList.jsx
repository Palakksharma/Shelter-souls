import React, { useEffect, useState } from "react";
import axios from "axios";

function ShelterList() {
  const [shelters, setShelters] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/shelters")
      .then((response) => {
        setShelters(response.data);
      })
      .catch((error) => {
        console.error("Error fetching shelters:", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Shelters</h2>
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
