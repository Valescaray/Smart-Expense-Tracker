const transactionModel = require("../models/transactionModel");

const transactionController = {
  /**
   * Get all transactions with filters
   * GET /api/transactions
   */
  getTransactions: async (req, res, next) => {
    try {
      const filters = {
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        type: req.query.type,
        accountId: req.query.accountId,
        categoryId: req.query.categoryId
      };
      
      const transactions = await transactionModel.findAll(req.user.id, filters);
      res.json(transactions);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get recent transactions (limit 10)
   * GET /api/transactions/recent
   */
  getRecentTransactions: async (req, res, next) => {
    try {
      const transactions = await transactionModel.findAll(req.user.id, { limit: 10 });
      res.json(transactions);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Get transaction summary
   * GET /api/transactions/summary
   */
  getSummary: async (req, res, next) => {
    try {
      const summary = await transactionModel.getSummary(req.user.id);
      res.json(summary);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Create new transaction
   * POST /api/transactions
   */
  createTransaction: async (req, res, next) => {
    try {
      const {
        category_id,
        account_id,
        amount,
        type,
        description,
        transaction_date,
        transaction_time,
        budget_id
      } = req.body;
      
      if (!category_id || !account_id || !amount || !type || !transaction_date) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      if (!['expense', 'income'].includes(type)) {
        return res.status(400).json({ error: "Type must be 'expense' or 'income'" });
      }
      
      const transaction = await transactionModel.create(req.user.id, {
        category_id,
        account_id,
        amount,
        type,
        description,
        transaction_date,
        transaction_time,
        budget_id
      });
      
      res.status(201).json(transaction);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Update transaction
   * PATCH /api/transactions/:id
   */
  updateTransaction: async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const transaction = await transactionModel.findById(id);
      if (!transaction) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      if (transaction.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      // Check if trying to update sensitive fields
      const sensitiveFields = ['amount', 'type', 'account_id', 'category_id'];
      const hasSensitiveUpdates = sensitiveFields.some(field => updates[field] !== undefined);
      
      if (hasSensitiveUpdates) {
        return res.status(400).json({ 
          error: "Cannot update amount, type, account, or category directly. Please delete and recreate the transaction." 
        });
      }
      
      const updatedTransaction = await transactionModel.update(id, updates);
      res.json(updatedTransaction);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Delete transaction
   * DELETE /api/transactions/:id
   */
  deleteTransaction: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      const transaction = await transactionModel.findById(id);
      if (!transaction) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      if (transaction.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await transactionModel.delete(id);
      res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = transactionController;
