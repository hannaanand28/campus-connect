import pg from 'pg';

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL || '';
const isLocal =
  !connectionString ||
  connectionString.includes('@localhost') ||
  connectionString.includes('@127.0.0.1') ||
  connectionString.includes('@db:');

export const pool = new Pool({
  connectionString,
  ...(isLocal ? {} : { ssl: { rejectUnauthorized: false } }),
});
