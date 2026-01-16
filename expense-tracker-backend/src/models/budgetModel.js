const db = require("./db");

const budgetModel = {
  /**
   * Create new budget
   * @param {string} userId - User UUID
   * @param {string} name - Budget name
   * @param {number} totalLimit - Total budget limit
   * @param {string} startDate - Start date (YYYY-MM-DD)
   * @param {string} endDate - End date (YYYY-MM-DD)
   * @returns {Object} Created budget
   */
  create: async (userId, name, totalLimit, startDate, endDate, accountId) => {
    const result = await db.query(
      `INSERT INTO budgets (user_id, name, total_limit, start_date, end_date, account_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [userId, name, totalLimit, startDate, endDate, accountId]
    );
    return result.rows[0];
  },

  /**
   * Find all budgets for a user
   * @param {string} userId - User UUID
   * @returns {Array} List of budgets
   */
  findAllByUserId: async (userId) => {
    const result = await db.query(
      `SELECT b.*, a.name as account_name, a.balance as account_balance 
       FROM budgets b
       LEFT JOIN accounts a ON b.account_id = a.id
       WHERE b.user_id = $1 
       ORDER BY b.start_date DESC`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Find budget by ID
   * @param {string} id - Budget UUID
   * @returns {Object|null} Budget object
   */
  findById: async (id) => {
    const result = await db.query("SELECT * FROM budgets WHERE id = $1", [id]);
    return result.rows[0] || null;
  },

  /**
   * Get current active budget
   * @param {string} userId - User UUID
   * @returns {Object|null} Active budget
   */
  getCurrentBudget: async (userId) => {
    const result = await db.query(
      `SELECT * FROM budgets 
       WHERE user_id = $1 
       AND CURRENT_DATE BETWEEN start_date AND end_date
       ORDER BY created_at DESC
       LIMIT 1`,
      [userId]
    );
    return result.rows[0] || null;
  },

  /**
   * Update budget
   * @param {string} id - Budget UUID
   * @param {Object} updates - Fields to update
   * @returns {Object|null} Updated budget
   */
  update: async (id, updates) => {
    const fields = [];
    const values = [];
    let paramCount = 1;

    const allowedFields = ["name", "total_limit", "start_date", "end_date"];

    Object.keys(updates).forEach((key) => {
      if (allowedFields.includes(key) && updates[key] !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(updates[key]);
        paramCount++;
      }
    });

    if (fields.length === 0) return null;

    values.push(id);
    const result = await db.query(
      `UPDATE budgets 
       SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  /**
   * Delete budget
   * @param {string} id - Budget UUID
   * @returns {boolean} True if deleted
   */
  delete: async (id) => {
    const result = await db.query(
      "DELETE FROM budgets WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rowCount > 0;
  },

  // --- Category Limits ---

  /**
   * Add category limit to budget
   * @param {string} budgetId - Budget UUID
   * @param {string} categoryId - Category UUID
   * @param {number} limitAmount - Limit amount
   * @returns {Object} Created category limit
   */
  addCategoryLimit: async (budgetId, categoryId, limitAmount) => {
    const result = await db.query(
      `INSERT INTO category_limits (budget_id, category_id, limit_amount)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [budgetId, categoryId, limitAmount]
    );
    return result.rows[0];
  },

  /**
   * Get all category limits for a budget
   * @param {string} budgetId - Budget UUID
   * @returns {Array} List of category limits with category details
   */
  getCategoryLimits: async (budgetId) => {
    const result = await db.query(
      `SELECT cl.*, c.name as category_name, c.icon, c.icon_color, c.type
       FROM category_limits cl
       JOIN categories c ON cl.category_id = c.id
       WHERE cl.budget_id = $1
       ORDER BY cl.limit_amount DESC`,
      [budgetId]
    );
    return result.rows;
  },

  /**
   * Update category limit
   * @param {string} id - Category limit UUID
   * @param {number} limitAmount - New limit amount
   * @returns {Object|null} Updated category limit
   */
  updateCategoryLimit: async (id, limitAmount) => {
    const result = await db.query(
      `UPDATE category_limits 
       SET limit_amount = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [limitAmount, id]
    );
    return result.rows[0] || null;
  },

  /**
   * Update category limit spent amount
   * @param {string} id - Category limit UUID
   * @param {number} spentAmount - New spent amount
   * @returns {Object|null} Updated category limit
   */
  updateCategoryLimitSpent: async (id, spentAmount) => {
    const result = await db.query(
      `UPDATE category_limits 
       SET spent_amount = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [spentAmount, id]
    );
    return result.rows[0] || null;
  },

  /**
   * Remove category limit
   * @param {string} id - Category limit UUID
   * @returns {boolean} True if deleted
   */
  removeCategoryLimit: async (id) => {
    const result = await db.query(
      "DELETE FROM category_limits WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rowCount > 0;
  },

  /**
   * Find category limit by ID
   * @param {string} id - Category limit UUID
   * @returns {Object|null} Category limit object
   */
  findCategoryLimitById: async (id) => {
    const result = await db.query("SELECT * FROM category_limits WHERE id = $1", [id]);
    return result.rows[0] || null;
  }
};

module.exports = budgetModel;
