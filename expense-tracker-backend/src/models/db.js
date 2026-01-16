const { Pool } = require("pg");
const config = require("../config");

// Create PostgreSQL connection pool
const pool = new Pool(config.database);

// Event listeners for connection pool
pool.on("connect", () => {
  console.log("✓ Database connected successfully");
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
  process.exit(-1);
});

// Helper function to execute queries
const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;

    if (config.nodeEnv === "development") {
      console.log("Executed query", {
        text: text.substring(0, 100),
        duration: `${duration}ms`,
        rows: res.rowCount,
      });
    }

    return res;
  } catch (error) {
    console.error("Database query error:", error.message);
    throw error;
  }
};

// Helper to get a client from the pool (for transactions)
const getClient = async () => {
  const client = await pool.connect();

  // Add query method to client
  const clientQuery = client.query;
  const clientRelease = client.release;

  // Monkey patch to track queries and releases
  client.query = (...args) => {
    client.lastQuery = args;
    return clientQuery.apply(client, args);
  };

  client.release = () => {
    // Clear last query
    client.lastQuery = undefined;
    return clientRelease.apply(client);
  };

  return client;
};

// Helper to set RLS session variable for authenticated user
const setUserContext = async (client, firebaseUid) => {
  await client.query('SET LOCAL "request.jwt.claims" = $1', [
    JSON.stringify({ sub: firebaseUid }),
  ]);
};

// Test database connection
const testConnection = async () => {
  try {
    const result = await query("SELECT NOW()");
    console.log("✓ Database connection test successful");
    return true;
  } catch (error) {
    console.error("✗ Database connection test failed:", error.message);
    throw error;
  }
};

module.exports = {
  query,
  pool,
  getClient,
  setUserContext,
  testConnection,
};
