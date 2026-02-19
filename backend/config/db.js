const { Pool } = require('pg');
require('dotenv').config();

const connUrl = process.env.DATABASE_URL || '';
const isLocalhost = connUrl.includes('localhost');

// Remove sslmode from URL so our ssl config takes precedence (Aiven self-signed cert)
const connectionString = isLocalhost ? connUrl : connUrl
  .replace(/[?&]sslmode=[^&]*/g, '')
  .replace(/\?&/, '?')
  .replace(/\?$/, '') || connUrl;

const pool = new Pool({
  connectionString,
  ssl: isLocalhost ? false : { rejectUnauthorized: false }
});

pool
  .connect()
  .then((client) => {
    console.log('Aiven PostgreSQL Connected Successfully');
    client.release();
  })
  .catch((err) => console.error('Database Connection Error:', err));

pool.on('error', (err) => {
  console.error('Unexpected database error:', err);
});

module.exports = pool;
