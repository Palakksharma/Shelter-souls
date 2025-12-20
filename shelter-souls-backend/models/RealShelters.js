import mongoose from 'mongoose';

const realSheltersSchema = new mongoose.Schema({
  contactPhone: String,
  contactEmail: String,
  // Add other fields if needed
}, { collection: 'real shelters' }); // specify collection name explicitly

const RealShelters = mongoose.model('RealShelters', realSheltersSchema);

export default RealShelters;
