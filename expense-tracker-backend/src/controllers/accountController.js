const accountModel = require("../models/accountModel");

const accountController = {
  /**
   * Get all accounts for current user
   * GET /api/accounts
   */
  getAccounts: async (req, res, next) => {
    try {
      const accounts = await accountModel.findAllByUserId(req.user.id);
      res.json(accounts);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Create new account
   * POST /api/accounts
   */
  createAccount: async (req, res, next) => {
    try {
      const { name, type, balance } = req.body;
      
      if (!name || !type) {
        return res.status(400).json({ error: "Name and type are required" });
      }
      
      const account = await accountModel.create(req.user.id, name, type, balance);
      res.status(201).json(account);
    } catch (error) {
      if (error.code === '23505') { // Unique violation
        return res.status(409).json({ error: "Account with this name already exists" });
      }
      next(error);
    }
  },

  /**
   * Update account
   * PATCH /api/accounts/:id
   */
  updateAccount: async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Verify ownership
      const account = await accountModel.findById(id);
      if (!account) {
        return res.status(404).json({ error: "Account not found" });
      }
      if (account.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const updatedAccount = await accountModel.update(id, updates);
      res.json(updatedAccount);
    } catch (error) {
      if (error.code === '23505') {
        return res.status(409).json({ error: "Account with this name already exists" });
      }
      next(error);
    }
  },

  /**
   * Delete account
   * DELETE /api/accounts/:id
   */
  deleteAccount: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Verify ownership
      const account = await accountModel.findById(id);
      if (!account) {
        return res.status(404).json({ error: "Account not found" });
      }
      if (account.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await accountModel.delete(id);
      res.json({ message: "Account deleted successfully" });
    } catch (error) {
      // Check for foreign key constraint violation (e.g. transactions exist)
      if (error.code === '23503') {
        return res.status(400).json({ 
          error: "Cannot delete account with existing transactions. Please delete transactions first." 
        });
      }
      next(error);
    }
  }
};

module.exports = accountController;
