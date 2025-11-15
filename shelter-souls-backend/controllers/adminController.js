const Shelter = require("../models/Shelter");

// Get all shelters
exports.listShelters = async (req, res) => {
  const shelters = await Shelter.find();
  res.json({ data: shelters });
};

// Add a shelter
exports.addShelter = async (req, res) => {
  const shelter = new Shelter(req.body);
  await shelter.save();
  res.json({ message: "Shelter created", shelter });
};

// Update a shelter
exports.updateShelter = async (req, res) => {
  const updated = await Shelter.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: "Shelter updated", shelter: updated });
};

// Delete a shelter
exports.deleteShelter = async (req, res) => {
  await Shelter.findByIdAndDelete(req.params.id);
  res.json({ message: "Shelter deleted" });
};
