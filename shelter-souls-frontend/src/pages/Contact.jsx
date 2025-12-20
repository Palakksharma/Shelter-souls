import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Contact() {
  const [contactInfo, setContactInfo] = useState({ contactPhone: "", contactEmail: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Replace with your backend API endpoint for contact info
    axios.get("http://localhost:5000/api/contactinfo")
      .then((response) => {
        setContactInfo({
          contactPhone: response.data.contactPhone,
          contactEmail: response.data.contactEmail,
        });
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch contact info");
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading contact info...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
      <p><strong>Phone:</strong> {contactInfo.contactPhone || "Not Available"}</p>
      <p><strong>Email:</strong> {contactInfo.contactEmail || "Not Available"}</p>
    </div>
  );
}
