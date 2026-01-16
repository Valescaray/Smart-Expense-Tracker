const db = require("./db");

const goalModel = {
  /**
   * Create new financial goal
   * @param {string} userId - User UUID
   * @param {Object} data - Goal data
   * @returns {Object} Created goal
   */
  create: async (userId, data) => {
    const { name, target_amount, monthly_contribution, deadline, icon, icon_color } = data;
    
    const result = await db.query(
      `INSERT INTO financial_goals 
       (user_id, name, target_amount, monthly_contribution, deadline, icon, icon_color)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [userId, name, target_amount, monthly_contribution, deadline, icon, icon_color]
    );
    return result.rows[0];
  },

  /**
   * Find all goals for a user
   * @param {string} userId - User UUID
   * @returns {Array} List of goals
   */
  findAllByUserId: async (userId) => {
    const result = await db.query(
      "SELECT * FROM financial_goals WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    return result.rows;
  },

  /**
   * Find goal by ID
   * @param {string} id - Goal UUID
   * @returns {Object|null} Goal object
   */
  findById: async (id) => {
    const result = await db.query("SELECT * FROM financial_goals WHERE id = $1", [id]);
    return result.rows[0] || null;
  },

  /**
   * Update goal
   * @param {string} id - Goal UUID
   * @param {Object} updates - Fields to update
   * @returns {Object|null} Updated goal
   */
  update: async (id, updates) => {
    const fields = [];
    const values = [];
    let paramCount = 1;

    const allowedFields = ["name", "target_amount", "monthly_contribution", "deadline", "icon", "icon_color"];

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
      `UPDATE financial_goals 
       SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  /**
   * Delete goal
   * @param {string} id - Goal UUID
   * @returns {boolean} True if deleted
   */
  delete: async (id) => {
    const result = await db.query(
      "DELETE FROM financial_goals WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rowCount > 0;
  },

  /**
   * Add contribution to goal
   * @param {string} goalId - Goal UUID
   * @param {number} amount - Contribution amount
   * @param {string} notes - Optional notes
   * @returns {Object} Created contribution
   */
  addContribution: async (goalId, amount, notes) => {
    const client = await db.getClient();
    try {
      await client.query("BEGIN");

      // 1. Add contribution record
      const result = await client.query(
        `INSERT INTO goal_contributions (goal_id, amount, notes)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [goalId, amount, notes]
      );
      const contribution = result.rows[0];

      // 2. Update goal current amount
      await client.query(
        "UPDATE financial_goals SET current_amount = current_amount + $1 WHERE id = $2",
        [amount, goalId]
      );

      await client.query("COMMIT");
      return contribution;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
};

module.exports = goalModel;
