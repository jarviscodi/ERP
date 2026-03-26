// controllers/auth.controller.js

const db = require("../models");
const userModel = db.userModel;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.SECRET_KEY || "509526";

// LOGIN
// LOGIN
const authLogin = async (req, res) => {
  try {
    const { email, password, captcha } = req.body; // <-- captcha also comes from frontend

    // --- STEP 1: Verify Captcha ---
    const lastCaptcha = await db.captchaModel.findOne({
      order: [["createdDate", "DESC"]], // latest captcha
    });

    if (!lastCaptcha) {
      return res.status(400).json({ message: "Captcha expired. Please refresh." });
    }

    const isCaptchaValid = await bcrypt.compare(captcha, lastCaptcha.hash);
    if (!isCaptchaValid) {
      return res.status(400).json({ message: "Invalid captcha" });
    }

    // --- STEP 2: Verify User ---
    const user = await userModel.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) return res.status(400).json({ message: "Invalid password" });

    // --- STEP 3: Generate Token ---
    const payload = {
      id: user.id,
      role: user.role,
      email: user.email,
    };

    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "30m" });

    await userModel.update({ access_token: token }, { where: { id: user.id } });

    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      accessToken: token,
    };

    // Set token in cookie (optional)
    res.cookie("userData", JSON.stringify(userData), {
      path: "/",
      maxAge: 30 * 60 * 1000,
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Login successful", data: userData });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// REGISTER
const newuser = async (req, res) => {
  try {
    const { name, email, role, password } = req.body;

    const hash = bcrypt.hashSync(password, 10);
    await userModel.create({ name, email, role, password: hash });

    return res.status(201).json({ status: true, message: "User registered successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET ALL USERS
const getUser = async (req, res) => {
  try {
    const users = await userModel.findAll({
      attributes: ["id", "name", "email", "role"],
    });

    if (users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }

    return res.status(200).json({
      status: true,
      data: users,
      message: "Users retrieved successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// LOGOUT
const logout = async (req, res) => {
  try {
    res.clearCookie("userData", {
      path: "/",
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

// GET COOKIE DATA
const getcookiesData = async (req, res) => {
  try {
    const cookie = req.cookies.userData;
    const parsed = cookie ? JSON.parse(cookie) : null;

    if (parsed) {
      const user = await userModel.findOne({ where: { id: parsed.id } });

      if (user?.access_token !== parsed.accessToken) {
        res.clearCookie("userData", { path: "/" });
      }
    }

    return res.status(200).json({ status: true, data: parsed || "" });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
const authenticate_user = async (req, res) => {
  // Get token from "Authorization: Bearer <token>"
  const authHeader = req.headers["authorization"];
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
    const user = await db.userModel.findOne({ where: { id: decoded.id } });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    return res.status(200).send({status:true,message:"verified user"})

    

  } catch (err) {
    console.error("Token verification failed:", err);
    return res.status(401).json({ message: "Invalid token" });
  }
};



module.exports = {
  authLogin,
  newuser,
  getUser,
  logout,
  getcookiesData,
  authenticate_user
};
