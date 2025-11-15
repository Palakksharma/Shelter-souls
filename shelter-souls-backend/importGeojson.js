
// import mongoose from "mongoose";
// import fs from "fs";
// import Shelter from "./models/Shelter.js";
// import dotenv from "dotenv";

// dotenv.config();

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB connected for import"))
//   .catch(err => console.error("❌ Connection error:", err));

// // Read the new GeoJSON file
// const geoData = JSON.parse(fs.readFileSync("punjab-shelters.geojson"));

// const shelters = geoData.features.map(f => {
//   const props = f.properties;
//   const coords = f.geometry.coordinates;

//   // Build address
//   let address = props['addr:street'] || '';
//   if (props['addr:city']) address += ', ' + props['addr:city'];
//   if (props['addr:postcode']) address += ' - ' + props['addr:postcode'];
//   if (!address) address = "Address not provided";

//   // Determine type
//   let type = "human";
//   if (props.animal_shelter || props.amenity === "animal_shelter") {
//     type = "animal";
//   }

//   // District
//   let district = props["addr:city"] || "Punjab";

//   return {
//     name: props.name || props["name:en"] || "Unnamed Shelter",
//     address,
//     location: {
//       type: "Point",
//       coordinates: [coords[0], coords[1]]
//     },
//     type,
//     district,
//     capacity: type === "animal" ? 40 : 100,
//     currentPopulation: Math.floor(Math.random() * (type === "animal" ? 20 : 80)),
//     status: "pending", // Admin will verify
//     addedBy: "OpenStreetMap",
//     contact: props.phone || props.contact || "",
//     openHours: props.opening_hours || "",
//     description: `${type === "animal" ? "Animal" : "Human"} shelter from OpenStreetMap` +
//                  (props.animal_shelter ? ` (${props.animal_shelter})` : ""),
//   };
// });

// console.log(`📊 Found ${shelters.length} shelters to import`);

// Shelter.insertMany(shelters)
//   .then((result) => {
//     console.log(`✅ Successfully imported ${result.length} shelters`);
//     console.log("\n📋 Imported shelters:");
//     result.forEach((s, i) => {
//       console.log(`${i + 1}. ${s.name} (${s.type}) - ${s.district}`);
//     });
//   })
//   .catch(err => console.error("❌ Import error:", err))
//   .finally(() => mongoose.disconnect());
import mongoose from "mongoose";
import fs from "fs";
import Shelter from "./models/Shelter.js";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected for import"))
  .catch(err => console.error("❌ Connection error:", err));

// Read the GeoJSON file - CHANGE THIS LINE if your file has a different name
const geoData = JSON.parse(fs.readFileSync("export (1).geojson"));



const shelters = geoData.features.map(f => {
  const props = f.properties;
  const coords = f.geometry.coordinates;

  // Build address
  let address = props['addr:street'] || '';
  if (props['addr:city']) address += ', ' + props['addr:city'];
  if (props['addr:postcode']) address += ' - ' + props['addr:postcode'];
  if (!address) address = "Address not provided";

  // Determine type
  let type = "human";
  if (props.animal_shelter || props.amenity === "animal_shelter") {
    type = "animal";
  }

  // District
  let district = props["addr:city"] || "Punjab";

  return {
    name: props.name || props["name:en"] || "Unnamed Shelter",
    address,
    location: {
      type: "Point",
      coordinates: [coords[0], coords[1]]
    },
    type,
    district,
    capacity: type === "animal" ? 40 : 100,
    currentPopulation: Math.floor(Math.random() * (type === "animal" ? 20 : 80)),
    status: "pending",
    addedBy: "OpenStreetMap",
    contact: props.phone || props.contact || "",
    openHours: props.opening_hours || "",
    description: `${type === "animal" ? "Animal" : "Human"} shelter from OpenStreetMap` +
                 (props.animal_shelter ? ` (${props.animal_shelter})` : ""),
  };
});

console.log(`📊 Found ${shelters.length} shelters to import`);

Shelter.insertMany(shelters)
  .then((result) => {
    console.log(`✅ Successfully imported ${result.length} shelters`);
    console.log("\n📋 Imported shelters:");
    result.forEach((s, i) => {
      console.log(`${i + 1}. ${s.name} (${s.type}) - ${s.district}`);
    });
  })
  .catch(err => console.error("❌ Import error:", err))
  .finally(() => mongoose.disconnect());
