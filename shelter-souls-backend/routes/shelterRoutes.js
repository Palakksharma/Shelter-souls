
// import express from "express";
// import Shelter from "../models/Shelter.js";

// const router = express.Router();

// /**
//  * GET /api/shelters
//  * List shelters, optional type filter (?type=human / animal / all)
//  */
// router.get("/", async (req, res) => {
//   try {
//     const { type } = req.query;

//     const filter = {};
//     if (type && type !== "all") {
//       filter.type = type; // "human" or "animal"
//     }

//     const shelters = await Shelter.find(filter);
//     res.json({ success: true, count: shelters.length, data: shelters });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// /**
//  * GET /api/shelters/nearby
//  * Nearby shelters within maxDistance meters
//  * Query: longitude, latitude, maxDistance, type=human|animal|all
//  */
// router.get("/nearby", async (req, res) => {
//   try {
//     const { longitude, latitude, maxDistance, type } = req.query;

//     const lon = parseFloat(longitude);
//     const lat = parseFloat(latitude);
//     const maxDist = parseFloat(maxDistance) || 50000; // default 50km

//     if (isNaN(lat) || isNaN(lon)) {
//       return res.status(400).json({
//         success: false,
//         message: "Valid latitude and longitude are required",
//       });
//     }

//     const typeFilter = {};
//     if (type && type !== "all") {
//       typeFilter.type = type; // "human" or "animal"
//     }

//     const shelters = await Shelter.find({
//       ...typeFilter,
//       location: {
//         $near: {
//           $geometry: { type: "Point", coordinates: [lon, lat] },
//           $maxDistance: maxDist,
//         },
//       },
//     });

//     res.json({ success: true, count: shelters.length, data: shelters });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// /**
//  * GET /api/shelters/recommend
//  * Recommend nearby shelters with most available space
//  * Query: latitude, longitude, type=human|animal|all
//  */
// router.get("/recommend", async (req, res) => {
//   try {
//     const { latitude, longitude, type } = req.query;

//     const lat = parseFloat(latitude);
//     const lon = parseFloat(longitude);

//     if (isNaN(lat) || isNaN(lon)) {
//       return res.status(400).json({
//         success: false,
//         message: "Valid latitude and longitude are required",
//       });
//     }

//     const typeFilter = {};
//     if (type && type !== "all") {
//       typeFilter.type = type; // "human" or "animal"
//     }

//     const MAX_DISTANCE_METERS = 200000; // 200km to be safe

//     const shelters = await Shelter.aggregate([
//       {
//         $geoNear: {
//           near: { type: "Point", coordinates: [lon, lat] }, // [lon, lat]
//           distanceField: "distance",
//           maxDistance: MAX_DISTANCE_METERS,
//           query: typeFilter,
//           spherical: true,
//         },
//       },
//       {
//         $addFields: {
//           capNum: { $toDouble: "$capacity" },
//           popNum: { $toDouble: "$currentPopulation" },
//         },
//       },
//       {
//         $addFields: {
//           availableSpace: { $subtract: ["$capNum", "$popNum"] },
//         },
//       },
//       {
//         $sort: {
//           availableSpace: -1,
//           distance: 1,
//         },
//       },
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

// helper to map query type -> DB value
function mapType(queryType) {
  if (!queryType || queryType === "all") return null;
  const t = queryType.toLowerCase();
  if (t === "animal") return "Animal";
  if (t === "human") return "Human";
  return null;
}

/**
 * GET /api/shelters
 * List shelters, optional type filter (?type=human / animal / all)
 */
router.get("/", async (req, res) => {
  try {
    const { type } = req.query;

    const filter = {};
    const mapped = mapType(type);
    if (mapped) {
      filter.type = mapped; // "Human" or "Animal" in DB
    }

    const shelters = await Shelter.find(filter);
    res.json({ success: true, count: shelters.length, data: shelters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * GET /api/shelters/nearby
 */
router.get("/nearby", async (req, res) => {
  try {
    const { longitude, latitude, maxDistance, type } = req.query;

    const lon = parseFloat(longitude);
    const lat = parseFloat(latitude);
    const maxDist = parseFloat(maxDistance) || 50000;

    if (isNaN(lat) || isNaN(lon)) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude and longitude are required",
      });
    }

    const typeFilter = {};
    const mapped = mapType(type);
    if (mapped) {
      typeFilter.type = mapped; // "Human" or "Animal"
    }

    const shelters = await Shelter.find({
      ...typeFilter,
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [lon, lat] },
          $maxDistance: maxDist,
        },
      },
    });

    res.json({ success: true, count: shelters.length, data: shelters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * GET /api/shelters/recommend
 */
router.get("/recommend", async (req, res) => {
  try {
    const { latitude, longitude, type } = req.query;

    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lon)) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude and longitude are required",
      });
    }

    const typeFilter = {};
    const mapped = mapType(type);
    if (mapped) {
      typeFilter.type = mapped; // "Human" or "Animal"
    }

    const MAX_DISTANCE_METERS = 200000;

    const shelters = await Shelter.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: [lon, lat] },
          distanceField: "distance",
          maxDistance: MAX_DISTANCE_METERS,
          query: typeFilter,
          spherical: true,
        },
      },
      {
        $addFields: {
          capNum: { $toDouble: "$capacity" },
          popNum: { $toDouble: "$currentPopulation" },
        },
      },
      {
        $addFields: {
          availableSpace: { $subtract: ["$capNum", "$popNum"] },
        },
      },
      {
        $sort: {
          availableSpace: -1,
          distance: 1,
        },
      },
      { $limit: 5 },
    ]);

    res.json({ success: true, count: shelters.length, data: shelters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
