const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// List categories
router.get("/", categoryController.getCategories);

// Create category
router.post("/", categoryController.createCategory);

// Update category
router.patch("/:id", categoryController.updateCategory);

// Delete category
router.delete("/:id", categoryController.deleteCategory);

module.exports = router;
