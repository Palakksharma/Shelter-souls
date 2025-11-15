import mongoose from "mongoose";

const EnrollmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model("Enrollment", EnrollmentSchema);
