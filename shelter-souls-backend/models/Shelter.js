
import mongoose from "mongoose";

const shelterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  // GeoJSON format for MongoDB geospatial queries
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  type: {
    type: String,
    enum: ['human', 'animal'],
    required: true
  },
  district: {
    type: String,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  currentPopulation: {
    type: Number,
    default: 0
  },
  cost: {
    type: Number,
    default: 0
  },
  contact: String,
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  isOvercrowded: {
    type: Boolean,
    default: false
  },
  addedBy: String,
  // Additional fields
  facilities: [String], // e.g., ['food', 'medical', 'clothing']
  openHours: String,
  description: String
}, { 
  timestamps: true 
});

// Create 2dsphere index for geospatial queries
shelterSchema.index({ location: '2dsphere' });

export default mongoose.model("Shelter", shelterSchema);
