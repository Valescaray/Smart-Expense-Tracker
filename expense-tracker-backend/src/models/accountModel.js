const db = require("./db");

const accountModel = {
  /**
   * Create new account
   * @param {string} userId - User UUID
   * @param {string} name - Account name
   * @param {string} type - Account type
   * @param {number} balance - Initial balance
   * @returns {Object} Created account
   */
  create: async (userId, name, type, balance = 0) => {
    const result = await db.query(
      `INSERT INTO accounts (user_id, name, type, balance)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, name, type, balance]
    );
    return result.rows[0];
  },

  /**
   * Find all accounts for a user
   * @param {string} userId - User UUID
   * @returns {Array} List of accounts
   */
  findAllByUserId: async (userId) => {
    const result = await db.query(
      "SELECT * FROM accounts WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    return result.rows;
  },

  /**
   * Find account by ID
   * @param {string} id - Account UUID
   * @returns {Object|null} Account object
   */
  findById: async (id) => {
    const result = await db.query("SELECT * FROM accounts WHERE id = $1", [id]);
    return result.rows[0] || null;
  },

  /**
   * Update account
   * @param {string} id - Account UUID
   * @param {Object} updates - Fields to update
   * @returns {Object|null} Updated account
   */
  update: async (id, updates) => {
    const fields = [];
    const values = [];
    let paramCount = 1;

    const allowedFields = ["name", "type", "balance"];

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
      `UPDATE accounts 
       SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  /**
   * Delete account
   * @param {string} id - Account UUID
   * @returns {boolean} True if deleted
   */
  delete: async (id) => {
    const result = await db.query(
      "DELETE FROM accounts WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rowCount > 0;
  }
};

module.exports = accountModel;
