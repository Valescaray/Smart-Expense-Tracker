const db = require("./db");

const categoryModel = {
  /**
   * Create new category
   * @param {string} userId - User UUID (or null for system)
   * @param {string} name - Category name
   * @param {string} type - 'expense' or 'income'
   * @param {string} icon - Icon name/path
   * @param {string} iconColor - Icon color hex/name
   * @param {boolean} isSystem - Is system category
   * @returns {Object} Created category
   */
  create: async (userId, name, type, icon, iconColor, isSystem = false) => {
    const result = await db.query(
      `INSERT INTO categories (user_id, name, type, icon, icon_color, is_system)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [userId, name, type, icon, iconColor, isSystem]
    );
    return result.rows[0];
  },

  /**
   * Find all categories for a user (including system defaults)
   * @param {string} userId - User UUID
   * @returns {Array} List of categories
   */
  findAllByUserId: async (userId) => {
    const result = await db.query(
      `SELECT * FROM categories 
       WHERE user_id = $1 OR user_id IS NULL 
       ORDER BY type, is_system DESC, name`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Find category by ID
   * @param {string} id - Category UUID
   * @returns {Object|null} Category object
   */
  findById: async (id) => {
    const result = await db.query("SELECT * FROM categories WHERE id = $1", [id]);
    return result.rows[0] || null;
  },

  /**
   * Update category
   * @param {string} id - Category UUID
   * @param {Object} updates - Fields to update
   * @returns {Object|null} Updated category
   */
  update: async (id, updates) => {
    const fields = [];
    const values = [];
    let paramCount = 1;

    const allowedFields = ["name", "type", "icon", "icon_color"];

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
      `UPDATE categories 
       SET ${fields.join(", ")}
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  /**
   * Delete category
   * @param {string} id - Category UUID
   * @returns {boolean} True if deleted
   */
  delete: async (id) => {
    const result = await db.query(
      "DELETE FROM categories WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rowCount > 0;
  }
};

module.exports = categoryModel;
