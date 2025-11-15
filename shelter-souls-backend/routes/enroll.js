import express from "express";
import Enrollment from "../models/Enrollment.js";
import nodemailer from "nodemailer";

const router = express.Router();

// Get count of enrollments
router.get("/count", async (req, res) => {
  try {
    const count = await Enrollment.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create enrollment
router.post("/", async (req, res) => {
  const { name, email } = req.body;
  try {
    const enrollment = new Enrollment({ name, email });
    await enrollment.save();

    // Send email notification
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: process.env.MAIL_USER,
      subject: "New Enrollment Received",
      text: `${name} (${email}) has enrolled.`,
    });

    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
