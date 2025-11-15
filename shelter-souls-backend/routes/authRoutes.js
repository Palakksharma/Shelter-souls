
// import express from "express";
// import User from "../models/User.js";
// import jwt from "jsonwebtoken";

// const router = express.Router();

// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });
//   if (!user || user.password !== password) {
//     return res.status(401).json({ message: "Invalid email or password" });
//   }

//   const token = jwt.sign(
//     { id: user._id, isAdmin: user.isAdmin, name: user.name, email: user.email },
//     process.env.JWT_SECRET,
//     { expiresIn: "1d" }
//   );

//   res.json({
//     message: "Login successful",
//     token,
//     user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
//   });
// });

// export default router;
import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Add log to check what is being received
  console.log("Login attempt:", { email, password });

  const user = await User.findOne({ email });
  // Log what is returned from database
  console.log("User found:", user);

  if (!user || user.password !== password) {
    // If user not found or password mismatch, log the error cause
    if (!user) {
      console.log("No user with this email");
    } else {
      console.log("Password mismatch:", user.password, password);
    }
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user._id, isAdmin: user.isAdmin, name: user.name, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    message: "Login successful",
    token,
    user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
  });
});

export default router;
