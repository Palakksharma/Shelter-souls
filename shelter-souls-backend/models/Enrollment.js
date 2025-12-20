// import mongoose from "mongoose";

// const EnrollmentSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true },
// }, { timestamps: true });

// export default mongoose.model("Enrollment", EnrollmentSchema);
import mongoose from "mongoose";

const EnrollmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },

    // new: human‑readable address from Nominatim
    liveAddress: { type: String },

    // new: exact geo location of victim
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      // [longitude, latitude]
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },

    // new: for admin workflow later
    status: {
      type: String,
      default: "pending", // pending | assigned | completed
    },
  },
  { timestamps: true }
);

// for geospatial queries if you ever need them
EnrollmentSchema.index({ location: "2dsphere" });

export default mongoose.model("Enrollment", EnrollmentSchema);
