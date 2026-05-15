const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.KORY_DATABASE_URL });

async function appendAudit(event) {
  const { type, actor, meta } = event;
  const q = 'INSERT INTO audit_events(type, actor, meta, created_at) VALUES($1,$2,$3,NOW())';
  await pool.query(q, [type, actor, meta || {}]);
}

module.exports = { appendAudit };