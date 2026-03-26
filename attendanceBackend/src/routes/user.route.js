const express = require("express");
const router = express.Router();

const controller = require("../controllers/auth.controller");
const auth = require("../middleware/auth");

// 🟢 Public Routes (no token needed)
router.get("/authenticate_user", controller.authenticate_user);
router.post("/login", controller.authLogin);
router.post("/register", controller.newuser); // You can rename from /newUser or /CreateUser
router.get("/getcookieData",controller.getcookiesData);

// 🔒 Protected Routes (token required)
router.get("/logout", auth.verifyToken, controller.logout);
router.get("/getuser", auth.verifyToken, controller.getUser);
router.get("/dashboard", auth.verifyToken, controller.getUser); // Protect this route

module.exports = router;
