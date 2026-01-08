import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    try {
      // Extract token
      token = req.headers.authorization.split(" ")[1];
      
      if (!token) {
        return res.status(401).json({ message: "No token provided" });
      }

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch user and attach to request
      req.user = await User.findById(decoded.id).select("-password");
      req.userId = decoded.id;
      
      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      next();
    } catch (err) {
      console.error("Auth error:", err.message);
      return res.status(401).json({ 
        message: "Not authorized, invalid token",
        error: err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token'
      });
    }
  } else {
    return res.status(401).json({ message: "No token provided" });
  }
};

// Role-based guard
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.isAdmin === true) {
    next();
  } else {
    return res.status(403).json({ message: "Admin access only" });
  }
};