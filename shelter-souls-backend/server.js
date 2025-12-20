
// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";

// import shelterRoutes from "./routes/shelterRoutes.js";
// import adminRoutes from "./routes/adminRoutes.js"; // admin CRUD, approvals, analytics
// import authRoutes from "./routes/authRoutes.js";
// import enrollRoutes from "./routes/enroll.js";
// import adminAuthRoutes from "./routes/adminAuth.js"; // admin login/seed
// import { requireAdmin } from "./middleware/authAdmin.js"; // admin guard

// dotenv.config();
// const app = express();

// // CORS setup
// app.use(
//   cors({
//     origin: "http://localhost:5173", // your React app
//     credentials: true,
//   })
// );

// app.use(express.json());

// // --- AUTH ROUTES ---
// // Admin authentication (login, seed admin user)
// app.use("/api/admin/auth", adminAuthRoutes);
// // General auth (if you already used this for something else)
// app.use("/api/auth", authRoutes);

// // --- PUBLIC ROUTES ---
// // Public shelter endpoints (list, nearby, recommend etc.)
// app.use("/api/shelters", shelterRoutes);
// // Public enroll (victim side)
// app.use("/api/enroll", enrollRoutes);

// // --- ADMIN-PROTECTED ROUTES (API level) ---
// // Admin-only shelter management & analytics
// app.use("/api/admin", requireAdmin, adminRoutes);
// // Example extra admin-only endpoints (if you want later):
// // app.use("/api/admin/enrollments", requireAdmin, enrollRoutes);

// // Test route
// app.get("/", (req, res) => {
//   res.json({
//     message: "🏠 Shelter Souls API is running!",
//     version: "1.0.0",
//     endpoints: {
//       getAllShelters: "/api/shelters",
//       nearbyShelters:
//         "/api/shelters/nearby?longitude=X&latitude=Y&maxDistance=10000",
//       recommendations:
//         "/api/shelters/recommend?longitude=X&latitude=Y&type=human",
//       overcrowded: "/api/shelters/overcrowded",
//       byType: "/api/shelters/type/:type",
//     },
//   });
// });

// app.get("/test", (req, res) => {
//   res.send("Backend is working!");
// });

// // MongoDB Connection
// console.log("🔄 Attempting to connect to MongoDB...");
// console.log(
//   "📝 MONGO_URI:",
//   process.env.MONGO_URI ? "Found in .env" : "❌ MISSING in .env"
// );

// mongoose
//   .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
//   .then(() => {
//     console.log("✅ MongoDB Connected Successfully");
//     console.log("🗺️  Geospatial index ready for location-based queries");
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection FAILED:");
//     console.error("Error Name:", err.name);
//     console.error("Error Message:", err.message);

//     if (err.message.includes("ECONNREFUSED")) {
//       console.error(
//         "\n💡 Fix: Make sure MongoDB is running locally or check your Atlas cluster status"
//       );
//     } else if (err.message.includes("authentication failed")) {
//       console.error(
//         "\n💡 Fix: Check your username/password in MONGO_URI"
//       );
//     } else if (
//       err.message.includes("timed out") ||
//       err.message.includes("ETIMEDOUT")
//     ) {
//       console.error(
//         "\n💡 Fix: Check your IP whitelist on MongoDB Atlas Network Access"
//       );
//       console.error(
//         "   Go to: Atlas Dashboard → Network Access → Add Current IP Address"
//       );
//     } else if (err.message.includes("bad auth")) {
//       console.error(
//         "\n💡 Fix: Invalid credentials. Check username and password in MONGO_URI"
//       );
//     }

//     console.error("\n🔍 Full error details:");
//     console.error(err);
//   });

// // GLOBAL ERROR HANDLER - Shows real error & stack!
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({
//     success: false,
//     message: err.message,
//     error: err.stack, // full stack trace in response for debugging
//   });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`📍 API: http://localhost:${PORT}`);
// });
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import shelterRoutes from "./routes/shelterRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";      // admin CRUD, approvals, analytics
import authRoutes from "./routes/authRoutes.js";
import enrollRoutes from "./routes/enroll.js";
import adminAuthRoutes from "./routes/adminAuth.js";    // admin login/seed
import { requireAdmin } from "./middleware/authAdmin.js"; // admin guard (used inside routes)

dotenv.config();
const app = express();

// CORS setup
app.use(
  cors({
    origin: "http://localhost:5173", // your React app
    credentials: true,
  })
);

app.use(express.json());

// --- AUTH ROUTES ---
// Admin authentication (login, seed admin user)
app.use("/api/admin/auth", adminAuthRoutes);
// General auth
app.use("/api/auth", authRoutes);

// --- PUBLIC ROUTES ---
// Public shelter endpoints (list, nearby, recommend etc.)
app.use("/api/shelters", shelterRoutes);
// Public enroll (victim side)
app.use("/api/enroll", enrollRoutes);

// --- ADMIN ROUTES ---
// Admin-only shelter management & analytics
// Each handler in adminRoutes already uses requireAdmin middleware where needed
app.use("/api/admin", adminRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "🏠 Shelter Souls API is running!",
    version: "1.0.0",
    endpoints: {
      getAllShelters: "/api/shelters",
      nearbyShelters:
        "/api/shelters/nearby?longitude=X&latitude=Y&maxDistance=10000",
      recommendations:
        "/api/shelters/recommend?longitude=X&latitude=Y&type=human",
      overcrowded: "/api/shelters/overcrowded",
      byType: "/api/shelters/type/:type",
    },
  });
});

app.get("/test", (req, res) => {
  res.send("Backend is working!");
});

// MongoDB Connection
console.log("🔄 Attempting to connect to MongoDB...");
console.log(
  "📝 MONGO_URI:",
  process.env.MONGO_URI ? "Found in .env" : "❌ MISSING in .env"
);

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    console.log("🗺️  Geospatial index ready for location-based queries");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection FAILED:");
    console.error("Error Name:", err.name);
    console.error("Error Message:", err.message);

    if (err.message.includes("ECONNREFUSED")) {
      console.error(
        "\n💡 Fix: Make sure MongoDB is running locally or check your Atlas cluster status"
      );
    } else if (err.message.includes("authentication failed")) {
      console.error(
        "\n💡 Fix: Check your username/password in MONGO_URI"
      );
    } else if (
      err.message.includes("timed out") ||
      err.message.includes("ETIMEDOUT")
    ) {
      console.error(
        "\n💡 Fix: Check your IP whitelist on MongoDB Atlas Network Access"
      );
      console.error(
        "   Go to: Atlas Dashboard → Network Access → Add Current IP Address"
      );
    } else if (err.message.includes("bad auth")) {
      console.error(
        "\n💡 Fix: Invalid credentials. Check username and password in MONGO_URI"
      );
    }

    console.error("\n🔍 Full error details:");
    console.error(err);
  });

// GLOBAL ERROR HANDLER - Shows real error & stack!
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message,
    error: err.stack, // full stack trace in response for debugging
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}`);
});
