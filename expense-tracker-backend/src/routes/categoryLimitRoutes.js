const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/budgetController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// Update limit
router.patch("/:id", budgetController.updateCategoryLimit);

// Remove limit
router.delete("/:id", budgetController.removeCategoryLimit);

module.exports = router;
