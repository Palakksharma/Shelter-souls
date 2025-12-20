
// import express from "express";
// import Shelter from "../models/Shelter.js";
// import { requireAdmin } from "../middleware/authAdmin.js";

// const router = express.Router();

// // List all shelters (admin only)
// router.get("/shelters", requireAdmin, async (req, res) => {
//   const shelters = await Shelter.find();
//   res.json({ data: shelters });
// });

// // Add shelter (admin only)
// router.post("/shelters", requireAdmin, async (req, res) => {
//   const shelter = new Shelter(req.body);
//   await shelter.save();
//   res.json({ message: "Shelter created", shelter });
// });

// // Update shelter (admin only)
// router.put("/shelters/:id", requireAdmin, async (req, res) => {
//   const updated = await Shelter.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );
//   res.json({ message: "Shelter updated", shelter: updated });
// });

// // Delete shelter (admin only)
// router.delete("/shelters/:id", requireAdmin, async (req, res) => {
//   await Shelter.findByIdAndDelete(req.params.id);
//   res.json({ message: "Shelter deleted" });
// });

// // List pending shelters (admin only)
// router.get("/pending", requireAdmin, async (req, res) => {
//   const pending = await Shelter.find({ status: "pending" });
//   res.json({ data: pending });
// });

// // Approve shelter (admin only)
// router.post("/approve/:id", requireAdmin, async (req, res) => {
//   const updated = await Shelter.findByIdAndUpdate(
//     req.params.id,
//     { status: "approved" },
//     { new: true }
//   );
//   res.json({ message: "Shelter approved", shelter: updated });
// });

// // Reject shelter (admin only)
// router.post("/reject/:id", requireAdmin, async (req, res) => {
//   const updated = await Shelter.findByIdAndUpdate(
//     req.params.id,
//     { status: "rejected" },
//     { new: true }
//   );
//   res.json({ message: "Shelter rejected", shelter: updated });
// });

// // Analytics (admin only)
// router.get("/analytics", requireAdmin, async (req, res) => {
//   const total = await Shelter.countDocuments();
//   const active = await Shelter.countDocuments({ status: "approved" });
//   const animal = await Shelter.countDocuments({ type: "animal", status: "approved" });
//   const human = await Shelter.countDocuments({ type: "human", status: "approved" });

//   res.json({ data: { total, active, animal, human } });
// });

// export default router;
import express from "express";
import Shelter from "../models/Shelter.js";
import { requireAdmin } from "../middleware/authAdmin.js";

const router = express.Router();

// List all shelters (admin only)
router.get("/shelters", requireAdmin, async (req, res) => {
  const shelters = await Shelter.find();
  res.json({ data: shelters });
});

// Add shelter (admin only)
router.post("/shelters", requireAdmin, async (req, res) => {
  const shelter = new Shelter(req.body);
  await shelter.save();
  res.json({ message: "Shelter created", shelter });
});

// Update shelter (admin only)
router.put("/shelters/:id", requireAdmin, async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({ message: "Shelter updated", shelter: updated });
});

// Delete shelter (admin only)
router.delete("/shelters/:id", requireAdmin, async (req, res) => {
  await Shelter.findByIdAndDelete(req.params.id);
  res.json({ message: "Shelter deleted" });
});

// List pending shelters (admin only)
router.get("/pending", requireAdmin, async (req, res) => {
  const pending = await Shelter.find({ status: "pending" });
  res.json({ data: pending });
});

// Approve shelter (admin only)
router.post("/approve/:id", requireAdmin, async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true }
  );
  res.json({ message: "Shelter approved", shelter: updated });
});

// Reject shelter (admin only)
router.post("/reject/:id", requireAdmin, async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(
    req.params.id,
    { status: "rejected" },
    { new: true }
  );
  res.json({ message: "Shelter rejected", shelter: updated });
});

// Analytics (admin only)
router.get("/analytics", requireAdmin, async (req, res) => {
  try {
    const total = await Shelter.countDocuments();
    const active = await Shelter.countDocuments({ status: "approved" });

    const animal = await Shelter.countDocuments({
      type: "Animal",
      status: "approved",
    });

    const human = await Shelter.countDocuments({
      type: "Human",
      status: "approved",
    });

    res.json({ data: { total, active, animal, human } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
