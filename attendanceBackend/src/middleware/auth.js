// middleware/auth.js

const jwt = require("jsonwebtoken");
const db = require("../models");
const User = db.userModel;
const SECRET_KEY = process.env.SECRET_KEY || "509526";

const verifyToken = async (req, res, next) => {
  // Get token from "Authorization: Bearer <token>"
  const authHeader = req.headers["authorization"];
  console.log("Himanshu",authHeader);
  
  const token = authHeader && authHeader.split(" ")[1];

  console.log("Received token:", token);

  if (!token) {
    res.clearCookie("userData", {
      path: "/",
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    const user = await User.findOne({ where: { id: decoded.id } });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = {
      id: user.id,
      role: user.role,
    };

    next(); // Proceed
  } catch (err) {
    console.error("Token verification failed:", err);
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { verifyToken };
