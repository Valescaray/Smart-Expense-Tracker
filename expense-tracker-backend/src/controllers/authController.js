const userModel = require("../models/userModel");

const authController = {
  /**
   * Get current authenticated user profile
   * Requires: verifyToken middleware (user attached to req.user)
   */
  getCurrentUser: async (req, res, next) => {
    try {
      // User is already attached to req.user by verifyToken middleware
      res.json({
        user: req.user,
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * Update current user profile
   * Requires: verifyToken middleware
   * Body: { display_name?, currency?, phone_number?, profile_image_url? }
   */
  updateProfile: async (req, res, next) => {
    try {
      const { display_name, currency, phone_number, profile_image_url } = req.body;
      const updates = {};

      // Only allow updating specific fields
      if (display_name !== undefined) {
        updates.display_name = display_name || null;
      }

      if (currency !== undefined) {
        // Validate currency format (3 letter code)
        if (currency && currency.length !== 3) {
          return res.status(400).json({
            error: "Invalid currency format",
            message: "Currency must be a 3-letter code (e.g., USD, NGN, EUR)",
          });
        }
        updates.currency = currency;
      }

      if (phone_number !== undefined) {
        updates.phone_number = phone_number || null;
      }

      if (profile_image_url !== undefined) {
        updates.profile_image_url = profile_image_url || null;
      }

      // Check if there are any updates
      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          error: "No updates provided",
          message:
            "Please provide at least one field to update (display_name, currency, phone_number, or profile_image_url)",
        });
      }

      // Update user
      const updatedUser = await userModel.update(req.user.id, updates);

      if (!updatedUser) {
        return res.status(404).json({
          error: "User not found",
          message: "User could not be found or updated",
        });
      }

      res.json({
        user: updatedUser,
        message: "Profile updated successfully",
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * Register new user (auto-called on first login)
   * This is typically handled by the verifyToken middleware,
   * but can be called explicitly if needed
   */
  register: async (req, res, next) => {
    try {
      const { firebase_uid, email, display_name, currency } = req.body;

      // Validate required fields
      if (!firebase_uid || !email) {
        return res.status(400).json({
          error: "Missing required fields",
          message: "firebase_uid and email are required",
        });
      }

      // Check if user already exists
      const existingUser = await userModel.findByFirebaseUid(firebase_uid);
      if (existingUser) {
        return res.status(409).json({
          error: "User already exists",
          message: "User with this Firebase UID already exists",
        });
      }

      // Create new user
      const user = await userModel.create(
        firebase_uid,
        email,
        display_name,
        currency || "NGN"
      );

      res.status(201).json({
        user,
        message: "User registered successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = authController;
