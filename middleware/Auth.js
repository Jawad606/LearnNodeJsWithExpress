// create a middleware to verify password using crypto-js
import jwt from "jsonwebtoken";

export const verifyAuth = (req, res, next) => {
  try {
    // Try to get token from cookie first, fallback to Authorization header
    const token = req.cookies.accessToken || 
      (req.headers.authorization && req.headers.authorization.replace("Bearer ", ""));
    
    if (!token) {
      return res.status(401).json({ message: "Access token missing" });
    }
    
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired", error: error.message });
    }
    res
      .status(500)
      .json({ message: "Error verifying token", error: error.message });
  }
};
