const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/budgetController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// Budget CRUD
router.get("/", budgetController.getBudgets);
router.get("/current", budgetController.getCurrentBudget);
router.post("/", budgetController.createBudget);
router.patch("/:id", budgetController.updateBudget);
router.delete("/:id", budgetController.deleteBudget);

// Category Limits
router.get("/:id/category-limits", budgetController.getCategoryLimits);
router.post("/:id/category-limits", budgetController.addCategoryLimit);

// Note: These routes operate on limit ID directly, so they are mounted differently or handled here?
// The user request specified: PATCH /api/category-limits/:id
// But usually we group by resource.
// I will mount a separate router for /api/category-limits in index.js or handle it here if I can.
// Actually, it's cleaner to have a separate route file for category-limits if the prefix is different.
// But since the controller is shared, I can just export another router or handle it in index.js.
// Let's stick to the requested paths.
// /api/budgets/... is handled here.
// /api/category-limits/... needs another mount point.

module.exports = router;
