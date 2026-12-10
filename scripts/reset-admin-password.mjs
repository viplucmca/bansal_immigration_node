/**
 * Reset an admin user's password in the `users` table.
 *
 * Usage (on the server, from the app root):
 *   ADMIN_EMAIL=admin@bansalimmigration.com ADMIN_PASSWORD='YourNewPassword' node scripts/reset-admin-password.mjs
 *
 * Uses DB_* from the environment (same as the Next.js app).
 */
import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

function resolveDbPassword() {
  if (process.env.DB_PASSWORD !== undefined) {
    return process.env.DB_PASSWORD || undefined;
  }
  if (process.env.MYSQL_PASSWORD !== undefined) {
    return process.env.MYSQL_PASSWORD || undefined;
  }
  return 'bansal';
}

const email = (process.env.ADMIN_EMAIL || 'admin@bansalimmigration.com').trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!password || password.length < 8) {
  console.error('Set ADMIN_PASSWORD (min 8 characters) before running this script.');
  process.exit(1);
}

const hash = await bcrypt.hash(password, 10);
const conn = await mysql.createConnection({
  host: process.env.DB_HOST || process.env.MYSQL_HOST || '127.0.0.1',
  user: process.env.DB_USERNAME || process.env.MYSQL_USER || 'bansal',
  password: resolveDbPassword(),
  database: process.env.DB_DATABASE || process.env.MYSQL_DATABASE || 'bansal_immigration_node',
  port: Number(process.env.DB_PORT || process.env.MYSQL_PORT) || 3306,
});

const [result] = await conn.execute(
  "UPDATE users SET password = ?, updated_at = NOW() WHERE LOWER(email) = ? AND role = 'admin'",
  [hash, email]
);
await conn.end();

console.log(`Updated ${result.affectedRows} admin row(s) for ${email}.`);