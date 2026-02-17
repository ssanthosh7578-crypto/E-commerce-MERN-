import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";

export const decode = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not logged in",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET); // ✅ correct order
    req.userId = decoded.id;  // ✅ match your /me route
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};
