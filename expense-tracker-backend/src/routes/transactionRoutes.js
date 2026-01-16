const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// List transactions
router.get("/", transactionController.getTransactions);

// Recent transactions
router.get("/recent", transactionController.getRecentTransactions);

// Summary
router.get("/summary", transactionController.getSummary);

// Create transaction
router.post("/", transactionController.createTransaction);

// Update transaction
router.patch("/:id", transactionController.updateTransaction);

// Delete transaction
router.delete("/:id", transactionController.deleteTransaction);

module.exports = router;
