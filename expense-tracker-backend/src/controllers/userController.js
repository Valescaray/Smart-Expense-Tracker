const userModel = require("../models/userModel");

const userController = {
  /**
   * Register or login user (create if not exists)
   * POST /api/users/register
   */
  register: async (req, res, next) => {
    try {
      const { firebase_uid, email, display_name} = req.user; // From auth middleware
      
      // Check if user exist
      let user = await userModel.findByFirebaseUid(firebase_uid);
      
      if (!user) {
        // Create new user
        user = await userModel.create(firebase_uid, email, display_name);
        res.status(201).json({
          message: "User registered successfully",
          user
        });
      } else {
        // User already exists, return user info
        res.status(200).json({
          message: "User logged in successfully",
          user
        });
      }
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get current user profile
   * GET /api/users/me
   */
  getProfile: async (req, res, next) => {
    try {
      const {firebase_uid} = req.user;
      const user = await userModel.findByFirebaseUid(firebase_uid);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Update user profile
   * PATCH /api/users/me
   */
  updateProfile: async (req, res, next) => {
    try {
      const { firebase_uid} = req.user;
      console.log("BODY RECEIVED:", req.body);
      const { display_name, currency } = req.body;
      
      // Get user ID first
      const user = await userModel.findByFirebaseUid(firebase_uid);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const updates = {};
      if (display_name !== undefined) updates.display_name = display_name;
      if (currency !== undefined) updates.currency = currency;
      
      const updatedUser = await userModel.update(user.id, updates);
      
      res.json({
        message: "Profile updated successfully",
        user: updatedUser
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = userController;
