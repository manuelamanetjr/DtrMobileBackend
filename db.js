// db.js
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:     process.env.DB_HOST,
  port:     Number(process.env.DB_PORT) || 3306,
  user:     process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  timezone: '+08:00',
  dateStrings: true,
  ssl: 'Amazon RDS', // ✅ Enables SSL with the bundled RDS CA
});

// Quick sanity check on startup
pool.getConnection()
  .then((conn) => {
    console.log('[db] connected to', process.env.DB_NAME);
    conn.release();
  })
  .catch((err) => {
    console.error('[db] connection failed:', err.message);
    process.exit(1);
  });

module.exports = pool;