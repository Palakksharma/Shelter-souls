
// import express from "express";
// import Enrollment from "../models/Enrollment.js";

// const router = express.Router();

// // create enrollment
// router.post("/", async (req, res) => {
//   try {
//     const { name, email, liveAddress, lat, lon } = req.body;

//     const enrollment = await Enrollment.create({
//       name,
//       email,
//       liveAddress,
//       location: {
//         type: "Point",
//         coordinates: [lon, lat], // [longitude, latitude]
//       },
//       status: "pending",
//     });

//     res.json({ success: true, data: enrollment });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // count endpoint (keep this if you already had it)
// router.get("/count", async (req, res) => {
//   try {
//     const count = await Enrollment.countDocuments();
//     res.json({ count });
//   } catch (err) {
//     res.status(500).json({ count: 0 });
//   }
// });

// export default router;
import express from "express";
import Enrollment from "../models/Enrollment.js";

const router = express.Router();

// create enrollment
router.post("/", async (req, res) => {
  try {
    const { name, email, liveAddress, lat, lon } = req.body;

    const enrollment = await Enrollment.create({
      name,
      email,
      liveAddress,
      location: {
        type: "Point",
        coordinates: [lon, lat], // [longitude, latitude]
      },
      status: "pending",
    });

    res.json({ success: true, data: enrollment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// total count
router.get("/count", async (req, res) => {
  try {
    const count = await Enrollment.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ count: 0 });
  }
});

// recent enrollments for admin dashboard
router.get("/", async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ success: true, data: enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
