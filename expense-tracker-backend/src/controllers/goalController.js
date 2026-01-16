const goalModel = require("../models/goalModel");

const goalController = {
  /**
   * Get all goals
   * GET /api/goals
   */
  getGoals: async (req, res, next) => {
    try {
      const goals = await goalModel.findAllByUserId(req.user.id);
      res.json(goals);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Create new goal
   * POST /api/goals
   */
  createGoal: async (req, res, next) => {
    try {
      const { name, target_amount, monthly_contribution, deadline, icon, icon_color } = req.body;
      
      if (!name || !target_amount) {
        return res.status(400).json({ error: "Name and target amount are required" });
      }
      
      const goal = await goalModel.create(req.user.id, {
        name,
        target_amount,
        monthly_contribution,
        deadline,
        icon,
        icon_color
      });
      
      res.status(201).json(goal);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Update goal
   * PATCH /api/goals/:id
   */
  updateGoal: async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const goal = await goalModel.findById(id);
      if (!goal) {
        return res.status(404).json({ error: "Goal not found" });
      }
      if (goal.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const updatedGoal = await goalModel.update(id, updates);
      res.json(updatedGoal);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Delete goal
   * DELETE /api/goals/:id
   */
  deleteGoal: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      const goal = await goalModel.findById(id);
      if (!goal) {
        return res.status(404).json({ error: "Goal not found" });
      }
      if (goal.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await goalModel.delete(id);
      res.json({ message: "Goal deleted successfully" });
    } catch (error) {
      next(error);
    }
  },

  /**
   * Add contribution
   * POST /api/goals/:id/contribute
   */
  addContribution: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { amount, notes } = req.body;
      
      if (!amount) {
        return res.status(400).json({ error: "Amount is required" });
      }
      
      const goal = await goalModel.findById(id);
      if (!goal) {
        return res.status(404).json({ error: "Goal not found" });
      }
      if (goal.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const contribution = await goalModel.addContribution(id, amount, notes);
      res.status(201).json(contribution);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = goalController;
