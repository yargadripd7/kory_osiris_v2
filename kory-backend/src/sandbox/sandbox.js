const { appendAudit } = require('../db/audit_store');
const { checkPolicy } = require('../gil/gil_service');
const { v4: uuidv4 } = require('uuid');
const { exec } = require('child_process');

async function runJob(job) {
  const id = uuidv4();
  const policy = await checkPolicy(job);
  if (!policy.allowed) {
    await appendAudit({ type: 'sandbox_blocked', actor: job.actor, meta: { id, reason: policy.reason } });
    return { job_id: id, status: 'blocked', reason: policy.reason };
  }
  const cmd = `docker run --rm --network=none --memory=128m --cpus=0.25 -i alpine:3.18 sh -c "echo 'sandbox run' && sleep 0.1"`;
  return new Promise((resolve) => {
    exec(cmd, { timeout: (job.timeout || 5) * 1000 }, async (err, stdout, stderr) => {
      const status = err ? 'error' : 'done';
      await appendAudit({ type: 'sandbox_run', actor: job.actor, meta: { id, status, stdout: stdout.slice(0,1000) } });
      resolve({ job_id: id, status, stdout, stderr });
    });
  });
}

module.exports = { runJob };