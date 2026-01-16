const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// Register/Login (idempotent)
router.post("/register", userController.register);

// Get profile
router.get("/me", userController.getProfile);

// Update profile
router.patch("/me", userController.updateProfile);

module.exports = router;
