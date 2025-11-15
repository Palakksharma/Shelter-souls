
// import express from "express";
// import Shelter from "../models/Shelter.js";

// const router = express.Router();

// // Existing route: Get all shelters
// router.get("/", async (req, res) => {
//   try {
//     const shelters = await Shelter.find({});
//     res.json({ success: true, count: shelters.length, data: shelters });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // Nearby shelters within radius
// router.get("/nearby", async (req, res) => {
//   const { latitude, longitude, maxDistance = 50000 } = req.query;
//   if (!latitude || !longitude) {
//     return res.status(400).json({ success: false, message: "Missing location parameters" });
//   }
//   try {
//     const shelters = await Shelter.aggregate([
//       {
//         $geoNear: {
//           near: { type: "Point", coordinates: [parseFloat(longitude), parseFloat(latitude)] },
//           distanceField: "distance",
//           maxDistance: parseInt(maxDistance),
//           spherical: true,
//         },
//       },
//     ]);
//     res.json({ success: true, count: shelters.length, data: shelters });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // AI/ML style best shelters recommendation
// router.get("/recommend", async (req, res) => {
//   const { latitude, longitude, type = "human" } = req.query;

//   if (!latitude || !longitude) {
//     return res.status(400).json({ success: false, message: "Missing location parameters" });
//   }

//   try {
//     const shelters = await Shelter.aggregate([
//       {
//         $geoNear: {
//           near: { type: "Point", coordinates: [parseFloat(longitude), parseFloat(latitude)] },
//           distanceField: "distance",
//           maxDistance: 50000,
//           spherical: true,
//         },
//       },
//       { $match: { type } },
//       {
//         $addFields: {
//           availableSpace: { $subtract: ["$capacity", "$currentPopulation"] },
//         },
//       },
//       { $match: { availableSpace: { $gt: 0 } } },
//       { $sort: { distance: 1, availableSpace: -1 } },
//       { $limit: 5 },
//     ]);
//     res.json({ success: true, count: shelters.length, data: shelters });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// export default router;
import express from "express";
import Shelter from "../models/Shelter.js";

const router = express.Router();

// Existing route: Get all shelters
router.get("/", async (req, res) => {
  try {
    const shelters = await Shelter.find({});
    res.json({ success: true, count: shelters.length, data: shelters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Nearby shelters within radius
router.get("/nearby", async (req, res) => {
  const { latitude, longitude, maxDistance = 50000 } = req.query;
  if (!latitude || !longitude) {
    return res.status(400).json({ success: false, message: "Missing location parameters" });
  }
  try {
    const shelters = await Shelter.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: [parseFloat(longitude), parseFloat(latitude)] },
          distanceField: "distance",
          maxDistance: parseInt(maxDistance),
          spherical: true,
        },
      },
    ]);
    res.json({ success: true, count: shelters.length, data: shelters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// AI/ML style best shelters recommendation
router.get("/recommend", async (req, res) => {
  const { latitude, longitude, type = "human" } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({ success: false, message: "Missing location parameters" });
  }

  try {
    const shelters = await Shelter.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: [parseFloat(longitude), parseFloat(latitude)] },
          distanceField: "distance",
          maxDistance: 50000,
          spherical: true,
        },
      },
      { $match: { type } },
      {
        $addFields: {
          availableSpace: { $subtract: ["$capacity", "$currentPopulation"] },
        },
      },
      { $match: { availableSpace: { $gt: 0 } } },
      { $sort: { distance: 1, availableSpace: -1 } },
      { $limit: 5 },
    ]);
    res.json({ success: true, count: shelters.length, data: shelters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
