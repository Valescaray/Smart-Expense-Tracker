const analyticsModel = require("../models/analyticsModel");

const analyticsController = {
  /**
   * Get spending by category
   * GET /api/analytics/spending-by-category
   */
  getSpendingByCategory: async (req, res, next) => {
    try {
      const { startDate, endDate } = req.query;
      
      // Default to current month if not provided
      const start = startDate || new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
      const end = endDate || new Date().toISOString().split('T')[0];
      
      const data = await analyticsModel.getSpendingByCategory(req.user.id, start, end);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get spending by account
   * GET /api/analytics/spending-by-account
   */
  getSpendingByAccount: async (req, res, next) => {
    try {
      const data = await analyticsModel.getSpendingByAccount(req.user.id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get monthly trends
   * GET /api/analytics/monthly-trends
   */
  getMonthlyTrends: async (req, res, next) => {
    try {
      const { accountId } = req.query;
      const data = await analyticsModel.getMonthlyTrends(req.user.id, accountId);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get top categories
   * GET /api/analytics/top-categories
   */
  getTopCategories: async (req, res, next) => {
    try {
      const data = await analyticsModel.getTopCategories(req.user.id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get budget performance
   * GET /api/analytics/budget-performance
   */
  getBudgetPerformance: async (req, res, next) => {
    try {
      const data = await analyticsModel.getBudgetPerformance(req.user.id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  getAchievements: async (req, res, next) => {
    try {
      const { startDate, endDate, category } = req.query;
      const start = startDate || new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
      const end = endDate || new Date().toISOString().split('T')[0];
      const data = await analyticsModel.getAchievements(req.user.id, start, end, category);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  getExpensesTrend: async (req, res, next) => {
    try {
      const { startDate, endDate } = req.query;
      const start = startDate || new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
      const end = endDate || new Date().toISOString().split('T')[0];
      const data = await analyticsModel.getExpensesTrend(req.user.id, start, end);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  getIncomeSources: async (req, res, next) => {
    try {
      const { startDate, endDate } = req.query;
      const start = startDate || new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
      const end = endDate || new Date().toISOString().split('T')[0];
      const data = await analyticsModel.getIncomeSources(req.user.id, start, end);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  getInExpenseTrend: async (req, res, next) => {
    try {
      const { startDate, endDate } = req.query;
      const start = startDate || new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
      const end = endDate || new Date().toISOString().split('T')[0];
      const data = await analyticsModel.getInExpenseTrend(req.user.id, start, end);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  getSpendingAndSavings: async (req, res, next) => {
    try {
      const { startDate, endDate } = req.query;
      const start = startDate || new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
      const end = endDate || new Date().toISOString().split('T')[0];
      const data = await analyticsModel.getSpendingAndSavings(req.user.id, start, end);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = analyticsController;
