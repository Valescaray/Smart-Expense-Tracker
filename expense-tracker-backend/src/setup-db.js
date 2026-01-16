const { Pool } = require("pg");
const config = require("./config");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const pool = new Pool(config.database);

async function runSQL(filePath) {
  const sql = fs.readFileSync(filePath, "utf8");
  console.log(`Running: ${path.basename(filePath)}...`);
  await pool.query(sql);
}

async function setupDatabase() {
  try {
    const base = path.resolve("database");

    // await runSQL(path.join(base, "schema.sql"));
    // await runSQL(path.join(base, "indexes.sql"));
    // await runSQL(path.join(base, "rls_policies.sql"));

    if (process.env.NODE_ENV !== "production") {
      console.log("Seeding development data...");
      await runSQL(path.join(base, "seed_data.sql"));
    }

    console.log("✅ Database setup completed successfully.");
  } catch (err) {
    console.error("❌ Database setup failed:", err.message);
  } finally {
    await pool.end();
  }
}

setupDatabase();
