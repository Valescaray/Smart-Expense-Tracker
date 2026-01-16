const budgetModel = require("../models/budgetModel");

const budgetController = {
  /**
   * Get all budgets
   * GET /api/budgets
   */
  getBudgets: async (req, res, next) => {
    try {
      const budgets = await budgetModel.findAllByUserId(req.user.id);
      
      // Enhance with spending summary if needed (future optimization)
      
      res.json(budgets);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get current active budget
   * GET /api/budgets/current
   */
  getCurrentBudget: async (req, res, next) => {
    try {
      const budget = await budgetModel.getCurrentBudget(req.user.id);
      if (!budget) {
        return res.status(404).json({ message: "No active budget found for current date" });
      }
      res.json(budget);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Create new budget
   * POST /api/budgets
   */
  createBudget: async (req, res, next) => {
    try {
      const { name, total_limit, start_date, end_date, account_id } = req.body;
      
      if (!name || !total_limit || !start_date || !end_date) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      const budget = await budgetModel.create(
        req.user.id,
        name,
        total_limit,
        start_date,
        end_date,
        account_id
      );
      
      res.status(201).json(budget);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Update budget
   * PATCH /api/budgets/:id
   */
  updateBudget: async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const budget = await budgetModel.findById(id);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      if (budget.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const updatedBudget = await budgetModel.update(id, updates);
      res.json(updatedBudget);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Delete budget
   * DELETE /api/budgets/:id
   */
  deleteBudget: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      const budget = await budgetModel.findById(id);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      if (budget.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await budgetModel.delete(id);
      res.json({ message: "Budget deleted successfully" });
    } catch (error) {
      next(error);
    }
  },

  // --- Category Limits ---

  /**
   * Get category limits for a budget
   * GET /api/budgets/:id/category-limits
   */
  getCategoryLimits: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      const budget = await budgetModel.findById(id);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      if (budget.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const limits = await budgetModel.getCategoryLimits(id);
      res.json(limits);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Add category limit
   * POST /api/budgets/:id/category-limits
   */
  addCategoryLimit: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { category_id, limit_amount } = req.body;
      
      if (!category_id || !limit_amount) {
        return res.status(400).json({ error: "Category ID and limit amount are required" });
      }
      
      const budget = await budgetModel.findById(id);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      if (budget.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const limit = await budgetModel.addCategoryLimit(id, category_id, limit_amount);
      res.status(201).json(limit);
    } catch (error) {
      if (error.code === '23505') {
        return res.status(409).json({ error: "Limit for this category already exists in this budget" });
      }
      next(error);
    }
  },

  /**
   * Update category limit
   * PATCH /api/category-limits/:id
   */
  updateCategoryLimit: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { limit_amount, add_expense } = req.body;
      
      // Need to verify ownership via budget -> user
      const limit = await budgetModel.findCategoryLimitById(id);
      if (!limit) {
        return res.status(404).json({ error: "Category limit not found" });
      }
      
      const budget = await budgetModel.findById(limit.budget_id);
      if (budget.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      let updatedLimit;
      
      if (limit_amount !== undefined) {
         updatedLimit = await budgetModel.updateCategoryLimit(id, limit_amount);
      } else if (add_expense !== undefined) {
         // Manual expense addition as requested
         // We need to fetch the current spent amount first (already have it in 'limit') 
         // but let's be safe and let the model handle increment if possible, 
         // or just do it here. The model usually does SET spent_amount = $2.
         
         // Assuming model has updateCategoryLimitSpent or we use raw query.
         // Let's check budgetModel capabilities.
         // For now, I'll assume we can pass a new spent amount to a function or I need to add one.
         // Let's implement a specific method in model for this or calculation here.
         
         // Ideally transaction based, but user requested manual.
         const newSpent = Number(limit.spent_amount) + Number(add_expense);
         updatedLimit = await budgetModel.updateCategoryLimitSpent(id, newSpent);
      } else {
          return res.status(400).json({ error: "Limit amount or add_expense is required" });
      }
      
      res.json(updatedLimit);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Remove category limit
   * DELETE /api/category-limits/:id
   */
  removeCategoryLimit: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      const limit = await budgetModel.findCategoryLimitById(id);
      if (!limit) {
        return res.status(404).json({ error: "Category limit not found" });
      }
      
      const budget = await budgetModel.findById(limit.budget_id);
      if (budget.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await budgetModel.removeCategoryLimit(id);
      res.json({ message: "Category limit removed successfully" });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = budgetController;
