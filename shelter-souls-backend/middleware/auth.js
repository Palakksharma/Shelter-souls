// // Simple auth middleware for demonstration purposes.
// // Check if user is logged in: you would typically decode and verify JWT or session.

// function isAuth(req, res, next) {
//   // This dummy example assumes user info is attached in req.user by some auth check
//   // You need a real JWT/session auth system for this to work properly

//   if (req.user) {
//     next(); // User logged in, continue
//   } else {
//     res.status(401).json({ message: "Unauthorized: Login required" });
//   }
// }

// export default isAuth;
import jwt from "jsonwebtoken";

export default function isAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}
