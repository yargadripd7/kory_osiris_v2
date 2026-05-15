async function checkPolicy(job) {
  const deny = ['ssh', 'curl', 'nmap', 'netcat', 'sudo', 'root'];
  const code = job.code || '';
  for (const d of deny) if (code.includes(d)) return { allowed: false, reason: `denylist matched: ${d}` };
  return { allowed: true, risk: 0.1 };
}

module.exports = { checkPolicy };