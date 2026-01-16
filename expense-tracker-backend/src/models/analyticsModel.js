const db = require("./db");

const analyticsModel = {
  /**
   * Get spending by category for a date range
   * @param {string} userId - User UUID
   * @param {string} startDate - Start date (YYYY-MM-DD)
   * @param {string} endDate - End date (YYYY-MM-DD)
   * @returns {Array} Spending breakdown
   */
  getSpendingByCategory: async (userId, startDate, endDate) => {
    const result = await db.query(
      `SELECT 
         c.name as category,
         c.icon,
         c.icon_color,
         COALESCE(SUM(t.amount), 0) as total_spent,
         COUNT(t.id) as transaction_count,
         ROUND(AVG(t.amount), 2) as avg_transaction
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = $1
         AND t.type = 'expense'
         AND t.transaction_date BETWEEN $2 AND $3
       GROUP BY c.id, c.name, c.icon, c.icon_color
       ORDER BY total_spent DESC`,
      [userId, startDate, endDate]
    );
    return result.rows;
  },

  /**
   * Get spending by account
   * @param {string} userId - User UUID
   * @returns {Array} Account usage summary
   */
  getSpendingByAccount: async (userId) => {
    const result = await db.query(
      `SELECT 
         a.id,
         a.name,
         a.type,
         a.balance as current_balance,
         COALESCE(SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END), 0) as total_income,
         COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as total_expenses
       FROM accounts a
       LEFT JOIN transactions t ON t.account_id = a.id
         AND DATE_TRUNC('month', t.transaction_date) = DATE_TRUNC('month', CURRENT_DATE)
       WHERE a.user_id = $1
       GROUP BY a.id, a.name, a.type, a.balance
       ORDER BY total_expenses DESC`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Get monthly trends (last 6 months)
   * @param {string} userId - User UUID
   * @returns {Array} Monthly trends
   */
  getMonthlyTrends: async (userId, accountId = null) => {
    let query = `
      SELECT 
         TO_CHAR(DATE_TRUNC('month', t.transaction_date), 'YYYY-MM-DD') as month,
         SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END) as total_expenses,
         SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END) as total_income,
         SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE -t.amount END) as net_savings
       FROM transactions t
       WHERE t.user_id = $1
       AND t.transaction_date >= CURRENT_DATE - INTERVAL '6 months'
    `;
    
    const params = [userId];
    
    if (accountId) {
      query += ` AND t.account_id = $2`;
      params.push(accountId);
    }
    
    query += `
       GROUP BY DATE_TRUNC('month', t.transaction_date)
       ORDER BY month DESC
    `;

    const result = await db.query(query, params);
    return result.rows;
  },

  /**
   * Get top categories (limit 5)
   * @param {string} userId - User UUID
   * @returns {Array} Top 5 expense categories
   */
  getTopCategories: async (userId) => {
    const result = await db.query(
      `SELECT 
         c.name as category,
         c.icon,
         c.icon_color,
         COALESCE(SUM(t.amount), 0) as total_spent
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = $1
         AND t.type = 'expense'
         AND DATE_TRUNC('month', t.transaction_date) = DATE_TRUNC('month', CURRENT_DATE)
       GROUP BY c.id, c.name, c.icon, c.icon_color
       ORDER BY total_spent DESC
       LIMIT 5`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Get budget performance
   * @param {string} userId - User UUID
   * @returns {Array} Budget performance summary
   */
  getBudgetPerformance: async (userId) => {
    const result = await db.query(
      `SELECT 
         b.id,
         b.name,
         b.total_limit,
         b.start_date,
         b.end_date,
         COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as spent,
         ROUND((COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) / NULLIF(b.total_limit, 0) * 100), 2) as percent_spent
       FROM budgets b
       LEFT JOIN transactions t ON t.budget_id = b.id
       WHERE b.user_id = $1
       GROUP BY b.id, b.name, b.total_limit, b.start_date, b.end_date
       ORDER BY b.created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Get achievements (category limits vs actuals)
   * @param {string} userId - User UUID
   * @param {string} startDate - Start date (YYYY-MM-DD)
   * @param {string} endDate - End date (YYYY-MM-DD)
   * @param {string} categoryName - Optional category name filter
   * @returns {Array} Achievement progress
   */
  getAchievements: async (userId, startDate, endDate, categoryName = null) => {
    let query = `
      SELECT 
        TO_CHAR(b.start_date, 'Mon') as month,
        DATE_TRUNC('month', b.start_date) as date_sort,
        SUM(cl.spent_amount) as expense,
        SUM(cl.limit_amount) as "limit"
      FROM category_limits cl
      JOIN budgets b ON cl.budget_id = b.id
      JOIN categories c ON cl.category_id = c.id
      WHERE b.user_id = $1
      AND b.start_date BETWEEN $2 AND $3
    `;
    
    const params = [userId, startDate, endDate];
    
    if (categoryName && categoryName !== 'All categories') {
      query += ` AND c.name = $4`;
      params.push(categoryName);
    }
    
    query += `
      GROUP BY TO_CHAR(b.start_date, 'Mon'), DATE_TRUNC('month', b.start_date)
      ORDER BY date_sort ASC
    `;

    const result = await db.query(query, params);
    return result.rows;
  },

  /**
   * Get expenses trend
   * @param {string} userId - User UUID
   * @param {string} startDate - Start date
   * @param {string} endDate - End date
   * @returns {Array} Monthly expense trend
   */
  getExpensesTrend: async (userId, startDate, endDate) => {
    const result = await db.query(
      `SELECT 
         TO_CHAR(transaction_date, 'Mon') as month,
         DATE_TRUNC('month', transaction_date) as date_sort,
         SUM(amount) as expense
       FROM transactions
       WHERE user_id = $1
       AND type = 'expense'
       AND transaction_date BETWEEN $2 AND $3
       GROUP BY TO_CHAR(transaction_date, 'Mon'), DATE_TRUNC('month', transaction_date)
       ORDER BY date_sort ASC`,
      [userId, startDate, endDate]
    );
    return result.rows;
  },

  /**
   * Get income sources
   * @param {string} userId - User UUID
   * @param {string} startDate - Start date
   * @param {string} endDate - End date
   * @returns {Array} Income by source
   */
  getIncomeSources: async (userId, startDate, endDate) => {
    const result = await db.query(
      `SELECT 
         c.name as source,
         SUM(t.amount) as expense,
         c.icon_color as color
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = $1
       AND t.type = 'income'
       AND t.transaction_date BETWEEN $2 AND $3
       GROUP BY c.name, c.icon_color
       ORDER BY expense DESC`,
      [userId, startDate, endDate]
    );
    return result.rows;
  },

  /**
   * Get income vs expense trend
   * @param {string} userId - User UUID
   * @param {string} startDate - Start date
   * @param {string} endDate - End date
   * @returns {Array} Monthly income vs expense
   */
  getInExpenseTrend: async (userId, startDate, endDate) => {
    const result = await db.query(
      `SELECT 
         TO_CHAR(transaction_date, 'Mon') as month,
         DATE_TRUNC('month', transaction_date) as date_sort,
         SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expense,
         SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income
       FROM transactions
       WHERE user_id = $1
       AND transaction_date BETWEEN $2 AND $3
       GROUP BY TO_CHAR(transaction_date, 'Mon'), DATE_TRUNC('month', transaction_date)
       ORDER BY date_sort ASC`,
      [userId, startDate, endDate]
    );
    return result.rows;
  },

  /**
   * Get spending and savings breakdown
   * @param {string} userId - User UUID
   * @param {string} startDate - Start date
   * @param {string} endDate - End date
   * @returns {Array} Monthly spending by account type + savings
   */
  getSpendingAndSavings: async (userId, startDate, endDate) => {
    // Determine account types first to build dynamic columns if needed, 
    // but for now we'll stick to fixed types related to common payments
    const result = await db.query(
      `SELECT 
         TO_CHAR(t.transaction_date, 'Mon') as month,
         DATE_TRUNC('month', t.transaction_date) as date_sort,
         SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE -t.amount END) as savings,
         SUM(CASE WHEN t.type = 'expense' AND a.type ILIKE '%card%' THEN t.amount ELSE 0 END) as "paymentCard",
         SUM(CASE WHEN t.type = 'expense' AND (a.type ILIKE '%bank%' OR a.type ILIKE '%transfer%') THEN t.amount ELSE 0 END) as "onlineCard",
         SUM(CASE WHEN t.type = 'expense' AND a.type ILIKE '%cash%' THEN t.amount ELSE 0 END) as cash
       FROM transactions t
       JOIN accounts a ON t.account_id = a.id
       WHERE t.user_id = $1
       AND t.transaction_date BETWEEN $2 AND $3
       GROUP BY TO_CHAR(t.transaction_date, 'Mon'), DATE_TRUNC('month', t.transaction_date)
       ORDER BY date_sort ASC`,
      [userId, startDate, endDate]
    );
    return result.rows;
  }
};

module.exports = analyticsModel;
