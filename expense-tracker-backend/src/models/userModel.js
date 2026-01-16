const db = require("./db");

const userModel = {
  /**
   * Find user by Firebase UID
   * @param {string} firebaseUid - Firebase authentication UID
   * @returns {Object|null} User object or null if not found
   */
  findByFirebaseUid: async (firebaseUid) => {
    const result = await db.query(
      "SELECT * FROM users WHERE firebase_uid = $1",
      [firebaseUid]
    );
    return result.rows[0] || null;
  },

  /**
   * Create new user
   * @param {string} firebaseUid - Firebase authentication UID
   * @param {string} email - User email
   * @param {string} displayName - User display name (optional)
   * @param {string} currency - User preferred currency (default: NGN)
   * @returns {Object} Created user object
   */
  create: async (firebaseUid, email, displayName = null, currency = "NGN") => {
    const result = await db.query(
      `INSERT INTO users (firebase_uid, email, display_name, currency)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [firebaseUid, email, displayName, currency]
    );
    return result.rows[0];
  },

  /**
   * Update user profile
   * @param {string} userId - User UUID
   * @param {Object} updates - Fields to update (display_name, currency)
   * @returns {Object|null} Updated user object or null
   */
  update: async (userId, updates) => {
    const fields = [];
    const values = [];
    let paramCount = 1;

    // Only allow updating specific fields
    const allowedFields = ["display_name", "currency", "phone_number", "profile_image_url"];

    Object.keys(updates).forEach((key) => {
      if (allowedFields.includes(key) && updates[key] !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(updates[key]);
        paramCount++;
      }
    });

    if (fields.length === 0) {
      return null;
    }

    values.push(userId);
    const result = await db.query(
      `UPDATE users 
       SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  /**
   * Get user by ID
   * @param {string} userId - User UUID
   * @returns {Object|null} User object or null if not found
   */
  findById: async (userId) => {
    const result = await db.query("SELECT * FROM users WHERE id = $1", [
      userId,
    ]);
    return result.rows[0] || null;
  },

  /**
   * Delete user
   * @param {string} userId - User UUID
   * @returns {boolean} True if deleted, false otherwise
   */
  delete: async (userId) => {
    const result = await db.query(
      "DELETE FROM users WHERE id = $1 RETURNING id",
      [userId]
    );
    return result.rowCount > 0;
  },
};

module.exports = userModel;
