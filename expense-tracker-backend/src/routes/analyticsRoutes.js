const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analyticsController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// Spending by category
router.get("/spending-by-category", analyticsController.getSpendingByCategory);

// Spending by account
router.get("/spending-by-account", analyticsController.getSpendingByAccount);

// Monthly trends
router.get("/monthly-trends", analyticsController.getMonthlyTrends);

// Top categories
router.get("/top-categories", analyticsController.getTopCategories);

// Budget performance
router.get("/budget-performance", analyticsController.getBudgetPerformance);

// New Analytics Routes
router.get("/achievements", analyticsController.getAchievements);
router.get("/expenses-trend", analyticsController.getExpensesTrend);
router.get("/income-sources", analyticsController.getIncomeSources);
router.get("/in-expense-trend", analyticsController.getInExpenseTrend);
router.get("/spending-and-savings", analyticsController.getSpendingAndSavings);

module.exports = router;
