const categoryModel = require("../models/categoryModel");

const categoryController = {
  /**
   * Get all categories (system + user custom)
   * GET /api/categories
   */
  getCategories: async (req, res, next) => {
    try {
      const { type } = req.query;
      let categories = await categoryModel.findAllByUserId(req.user.id);
      
      if (type) {
        categories = categories.filter(c => c.type === type);
      }
      
      res.json(categories);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Create custom category
   * POST /api/categories
   */
  createCategory: async (req, res, next) => {
    try {
      const { name, type, icon, icon_color } = req.body;
      
      if (!name || !type) {
        return res.status(400).json({ error: "Name and type are required" });
      }
      
      if (!['expense', 'income'].includes(type)) {
        return res.status(400).json({ error: "Type must be 'expense' or 'income'" });
      }
      
      const category = await categoryModel.create(
        req.user.id, 
        name, 
        type, 
        icon, 
        icon_color, 
        false // isSystem = false
      );
      
      res.status(201).json(category);
    } catch (error) {
      if (error.code === '23505') {
        return res.status(409).json({ error: "Category with this name already exists" });
      }
      next(error);
    }
  },

  /**
   * Update user's custom category
   * PATCH /api/categories/:id
   */
  updateCategory: async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Verify ownership and not system category
      const category = await categoryModel.findById(id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      
      if (category.is_system) {
        return res.status(403).json({ error: "Cannot modify system categories" });
      }
      
      if (category.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const updatedCategory = await categoryModel.update(id, updates);
      res.json(updatedCategory);
    } catch (error) {
      if (error.code === '23505') {
        return res.status(409).json({ error: "Category with this name already exists" });
      }
      next(error);
    }
  },

  /**
   * Delete user's custom category
   * DELETE /api/categories/:id
   */
  deleteCategory: async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Verify ownership and not system category
      const category = await categoryModel.findById(id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      
      if (category.is_system) {
        return res.status(403).json({ error: "Cannot delete system categories" });
      }
      
      if (category.user_id !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await categoryModel.delete(id);
      res.json({ message: "Category deleted successfully" });
    } catch (error) {
      if (error.code === '23503') {
        return res.status(400).json({ 
          error: "Cannot delete category that is in use (transactions or budgets exist)." 
        });
      }
      next(error);
    }
  }
};

module.exports = categoryController;
