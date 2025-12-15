const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production"
    ? { rejectUnauthorized: false }
    : false
});

async function runMigrations(sql) {
  await pool.query(sql);
}

module.exports = { pool, runMigrations };
