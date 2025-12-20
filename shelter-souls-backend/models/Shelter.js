
// import mongoose from "mongoose";

// const shelterSchema = new mongoose.Schema(
//   {
//     name: String,
//     type: String, // "Human" or "Animal"
//     address: String,
//     contactPhone: String,
//     contactEmail: String,
//     spacesAvailable: Number,
//     capacity: Number,
//     currentPopulation: Number,
//     description: String,
//     location: {
//       type: { type: String, enum: ["Point"], default: "Point" },
//       coordinates: { type: [Number], required: true }, // [lon, lat]
//     },
//     addedBy: String,
//     isApproved: { type: Boolean, default: false }, // <--- NEW
//   },
//   { timestamps: true }
// );

// shelterSchema.index({ location: "2dsphere" });

// export default mongoose.model("Shelter", shelterSchema, "real shelters");
import mongoose from "mongoose";

const shelterSchema = new mongoose.Schema(
  {
    name: String,
    type: String, // "Human" or "Animal"
    address: String,
    contactPhone: String,
    contactEmail: String,
    spacesAvailable: Number,
    capacity: Number,
    currentPopulation: Number,
    description: String,
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true }, // [longitude, latitude]
    },
    addedBy: String,
    // status used by admin panel for approval
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Create 2dsphere index on location
shelterSchema.index({ location: "2dsphere" });

// Export model using same name your routes import
export default mongoose.model("Shelter", shelterSchema, "real shelters");
