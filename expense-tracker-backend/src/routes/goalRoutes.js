const express = require("express");
const router = express.Router();
const goalController = require("../controllers/goalController");
const { authenticate } = require("../middleware/authJwt");

// All routes require authentication
router.use(authenticate);

// List goals
router.get("/", goalController.getGoals);

// Create goal
router.post("/", goalController.createGoal);

// Update goal
router.patch("/:id", goalController.updateGoal);

// Delete goal
router.delete("/:id", goalController.deleteGoal);

// Add contribution
router.post("/:id/contribute", goalController.addContribution);

module.exports = router;
