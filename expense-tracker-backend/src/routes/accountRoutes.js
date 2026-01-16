const express = require("express");
const router = express.Router();
const accountController = require("../controllers/accountController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// List accounts
router.get("/", accountController.getAccounts);

// Create account
router.post("/", accountController.createAccount);

// Update account
router.patch("/:id", accountController.updateAccount);

// Delete account
router.delete("/:id", accountController.deleteAccount);

module.exports = router; 
