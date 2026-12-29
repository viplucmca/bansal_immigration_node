/**
 * Create a Laravel Sanctum-style CRM token for an admin user.
 *
 * The full token is printed once. Only the SHA-256 hash is stored in
 * personal_access_tokens. Paste the printed value into Migration CRM as
 * BANSAL_API_TOKEN.
 *
 * Usage, from the app root, with the site database env loaded:
 *   node scripts/generate-crm-api-token.mjs --email admin@bansalimmigration.com
 *   node scripts/generate-crm-api-token.mjs --email admin@bansalimmigration.com --name "CRM Integration"
 */
import { createHash, randomBytes } from 'crypto';
import { existsSync, readFileSync } from 'fs';
import mysql from 'mysql2/promise';
import { resolve } from 'path';

function loadEnvFile(fileName) {
  const filePath = resolve(process.cwd(), fileName);
  if (!existsSync(filePath)) return;
  const text = readFileSync(filePath, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (!key || process.env[key] !== undefined) continue;
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

function argValue(flag) {
  const index = process.argv.indexOf(flag);
  if (index === -1) return '';
  return (process.argv[index + 1] || '').trim();
}

function positionalEmail() {
  return process.argv.slice(2).find((value) => value.includes('@') && !value.startsWith('--')) || '';
}

function resolveDbPassword() {
  if (process.env.DB_PASSWORD !== undefined) {
    return process.env.DB_PASSWORD || undefined;
  }
  if (process.env.MYSQL_PASSWORD !== undefined) {
    return process.env.MYSQL_PASSWORD || undefined;
  }
  return 'bansal';
}

function sanctumSecret(length = 40) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let secret = '';
  while (secret.length < length) {
    for (const byte of randomBytes(length)) {
      if (byte >= 248) continue;
      secret += chars[byte % chars.length];
      if (secret.length === length) break;
    }
  }
  return secret;
}

const nodeEnv = process.env.NODE_ENV || 'development';
if (nodeEnv === 'production') {
  loadEnvFile('.env.production.local');
  loadEnvFile('.env.local');
  loadEnvFile('.env.production');
  loadEnvFile('.env');
} else {
  loadEnvFile('.env.local');
  loadEnvFile('.env');
}

const email = (argValue('--email') || positionalEmail()).toLowerCase();
const today = new Date().toISOString().slice(0, 10);
const tokenName = argValue('--name') || `CRM Integration - ${today}`;

if (!email) {
  console.error('Usage: node scripts/generate-crm-api-token.mjs --email admin@example.com [--name "CRM Integration"]');
  console.error('   or: node scripts/generate-crm-api-token.mjs admin@example.com');
  process.exit(1);
}

const secret = sanctumSecret();
const hashed = createHash('sha256').update(secret).digest('hex');
const conn = await mysql.createConnection({
  host: process.env.DB_HOST || process.env.MYSQL_HOST || '127.0.0.1',
  user: process.env.DB_USERNAME || process.env.MYSQL_USER || 'bansal',
  password: resolveDbPassword(),
  database: process.env.DB_DATABASE || process.env.MYSQL_DATABASE || 'bansal_immigration_node',
  port: Number(process.env.DB_PORT || process.env.MYSQL_PORT) || 3306,
});

try {
  const [users] = await conn.execute(
    "SELECT id, name, email, role FROM users WHERE LOWER(email) = ? LIMIT 1",
    [email]
  );
  const user = users[0];
  if (!user) {
    console.error(`User with email '${email}' not found.`);
    process.exitCode = 1;
  } else if (String(user.role || '') !== 'admin') {
    console.error(`User '${email}' is not an admin. Only admin users can generate CRM API tokens.`);
    process.exitCode = 1;
  } else {
    const [result] = await conn.execute(
      `INSERT INTO personal_access_tokens
        (tokenable_type, tokenable_id, name, token, abilities, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
      ['App\\Models\\User', user.id, tokenName, hashed, JSON.stringify(['crm:read'])]
    );
    const plain = `${result.insertId}|${secret}`;

    console.log('API token generated successfully.');
    console.log(`User: ${user.name} (${user.email})`);
    console.log(`Token name: ${tokenName}`);
    console.log('Save this token now. You will not be able to see it again.');
    console.log('Paste it into Migration CRM as BANSAL_API_TOKEN, then restart CRM.');
    console.log('Token:');
    console.log(plain);
  }
} finally {
  await conn.end();
}
