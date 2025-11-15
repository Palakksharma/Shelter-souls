import express from "express";
import Shelter from "../models/Shelter.js";
import isAuth from "../middleware/auth.js";
import isAdmin from "../middleware/admin.js";



const router = express.Router();

// List all shelters
router.get("/shelters", isAuth, isAdmin, async (req, res) => {
  const shelters = await Shelter.find();
  res.json({ data: shelters });
});

// Add shelter
router.post("/shelters", isAuth, isAdmin, async (req, res) => {
  const shelter = new Shelter(req.body);
  await shelter.save();
  res.json({ message: "Shelter created", shelter });
});

// Update shelter
router.put("/shelters/:id", isAuth, isAdmin, async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: "Shelter updated", shelter: updated });
});

// Delete shelter
router.delete("/shelters/:id", isAuth, isAdmin, async (req, res) => {
  await Shelter.findByIdAndDelete(req.params.id);
  res.json({ message: "Shelter deleted" });
});

// List pending shelters
router.get("/pending", isAuth, isAdmin, async (req, res) => {
  const pending = await Shelter.find({ status: "pending" });
  res.json({ data: pending });
});

// Approve
router.post("/approve/:id", isAuth, isAdmin, async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(req.params.id, { status: "approved" }, { new: true });
  res.json({ message: "Shelter approved", shelter: updated });
});

// Reject
router.post("/reject/:id", isAuth, isAdmin, async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(req.params.id, { status: "rejected" }, { new: true });
  res.json({ message: "Shelter rejected", shelter: updated });
});

// Analytics
router.get("/analytics", isAuth, isAdmin, async (req, res) => {
  const total = await Shelter.countDocuments();
  const active = await Shelter.countDocuments({ status: "approved" });
  const animal = await Shelter.countDocuments({ type: "animal", status: "approved" });
  const human = await Shelter.countDocuments({ type: "human", status: "approved" });
  res.json({ data: { total, active, animal, human } });
});

export default router;
