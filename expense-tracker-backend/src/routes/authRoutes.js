const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { verifyToken } = require("../middleware/authJwt");
const { asyncHandler } = require("../middleware/errorHandler");

/**
 * @route   GET /api/auth/me
 * @desc    Get current authenticated user profile
 * @access  Private (requires authentication)
 */
router.get("/me", verifyToken, asyncHandler(authController.getCurrentUser));

/**
 * @route   PATCH /api/auth/me
 * @desc    Update current user profile
 * @access  Private (requires authentication)
 * @body    { display_name?, currency? }
 */
router.patch("/me", verifyToken, asyncHandler(authController.updateProfile));

/**
 * @route   POST /api/auth/register
 * @desc    Register new user (optional, usually auto-handled by middleware)
 * @access  Public
 * @body    { firebase_uid, email, display_name?, currency? }
 */
router.post("/register", asyncHandler(authController.register));

module.exports = router;
