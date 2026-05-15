const express = require('express');
const router = express.Router();
const { infer } = require('../orchestrator/orchestrator');
const { appendAudit } = require('../db/audit_store');

router.post('/', async (req, res) => {
  const { prompt, opts } = req.body;
  try {
    const out = await infer(prompt, opts || {});
    await appendAudit({ type: 'infer', actor: 'system', meta: { prompt: prompt.slice(0,200) } });
    res.json(out);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;