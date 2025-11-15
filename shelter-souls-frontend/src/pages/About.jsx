import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 py-12 px-2">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center pb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-wide mb-5 drop-shadow-lg">
          About Shelter Souls
        </h1>
        
      </div>

      {/* Info Cards */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Story Card */}
        <div className="bg-[#18181c] rounded-2xl shadow-2xl p-8 flex flex-col justify-between hover:-translate-y-1 transition">
          <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            <span className="font-semibold text-blue-300">Shelter Souls</span> helps you instantly discover safe, available shelters for both humans and animals.
            Our aim is to save lives and enhance well-being using open data and smart technology.
          </p>
          <div className="flex gap-2 items-center mt-5">
            <span className="inline-block bg-blue-500 h-4 w-4 rounded-full"></span>
            <span className="text-sm text-blue-400 font-bold">Empower. Connect. Secure.</span>
          </div>
        </div>
        {/* How it Works Card */}
        <div className="bg-[#181822] rounded-2xl shadow-2xl p-8 hover:-translate-y-1 transition">
          <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
          <ul className="list-disc ml-5 text-md text-gray-200 space-y-2">
            <li>Real-time shelter listings from OpenStreetMap and local databases.</li>
            <li>Filters to select animal/human/nearby shelters instantly.</li>
            <li>AI recommends the best and closest shelters for your location.</li>
            <li>Clear address, contact, and status details for each shelter.</li>
          </ul>
        </div>
        {/* Why Card */}
        <div className="bg-[#18181c] rounded-2xl shadow-2xl p-8 hover:-translate-y-1 transition">
          <h2 className="text-3xl font-bold text-white mb-4">Why This Matters</h2>
          <ul className="list-none text-gray-300 space-y-2">
            <li className="pl-5 relative before:absolute before:left-0 before:content-['★'] before:text-blue-400">Faster access for people and animals in crisis.</li>
            <li className="pl-5 relative before:absolute before:left-0 before:content-['★'] before:text-blue-400">Useful for government, NGOs, and volunteers.</li>
            <li className="pl-5 relative before:absolute before:left-0 before:content-['★'] before:text-blue-400">Open, transparent, and community-powered data.</li>
          </ul>
        </div>
        {/* Data and Tech Card */}
        <div className="bg-[#181822] rounded-2xl shadow-2xl p-8 hover:-translate-y-1 transition flex flex-col">
          <h2 className="text-3xl font-bold text-white mb-4">Data & Team</h2>
          <p className="text-gray-300 mb-4">
            Powered by <a href="https://www.openstreetmap.org" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">OpenStreetMap</a> and authentic government sources. Continuously improved by <span className="font-semibold text-blue-300">Palak</span> (Computer Science, Project Lead).
            <br />
            <span className="block mt-4">
              Contact: <span className="text-blue-400">palaksharma111103@gmail.com</span>
            </span>
          </p>
          <div className="flex-1 flex items-end justify-end">
            <span className="text-xs text-gray-600 font-mono">© 2025 Shelter Souls Project</span>
          </div>
        </div>
      </div>
    </div>
  );
}
