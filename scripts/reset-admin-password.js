/* Reset (or create) the admin password: node scripts/reset-admin-password.js <new-password>
   Uses the same DATA_DIR / DB_PATH environment variables as the server. */
const crypto = require('crypto');
const store = require('../db.js');

const pw = process.argv[2];
if (!pw || pw.length < 6) {
  console.error('Usage: node scripts/reset-admin-password.js <new-password>  (at least 6 characters)');
  process.exit(1);
}
const salt = crypto.randomBytes(16).toString('hex');
const hash = crypto.scryptSync(pw, salt, 64).toString('hex');
store.db.prepare(`INSERT INTO admin_users (username, salt, hash) VALUES ('admin', ?, ?)
  ON CONFLICT(username) DO UPDATE SET salt = excluded.salt, hash = excluded.hash`).run(salt, hash);
/* log out every existing admin session */
store.db.prepare('DELETE FROM sessions').run();
console.log('Admin password updated in ' + store.DB_PATH);
