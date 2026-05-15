const express = require('express');
const router = express.Router();
const { signAdmin, verifyToken } = require('../auth/jwt');
const { appendAudit } = require('../db/audit_store');

const ADMIN_PASSWORD_ENV = 'KORY_ADMIN_PASSWORD';

router.post('/login', async (req, res) => {
  const { password } = req.body;
  if (!process.env[ADMIN_PASSWORD_ENV]) {
    return res.status(500).json({ error: 'Admin password not configured' });
  }
  if (password === process.env[ADMIN_PASSWORD_ENV]) {
    const token = signAdmin({ sub: 'Michael', role: 'admin', immutable: true });
    await appendAudit({ type: 'admin_login', actor: 'Michael', meta: { ip: req.ip } });
    return res.json({ token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

module.exports = router;