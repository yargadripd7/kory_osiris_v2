const Redis = require('ioredis');
const redis = new Redis(process.env.KORY_REDIS_URL);
const { callHosted } = require('../adapters/hosted_adapter');
const { spawn } = require('child_process');

async function infer(prompt, opts = {}) {
  const key = `cache:${Buffer.from(prompt).toString('base64')}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  try {
    const res = await callTorchViaStub(prompt, opts);
    await redis.set(key, JSON.stringify(res), 'EX', 3600);
    return res;
  } catch (e) {
    const res = await callHosted(prompt, opts);
    await redis.set(key, JSON.stringify(res), 'EX', 300);
    return res;
  }
}

function callTorchViaStub(prompt, opts) {
  return new Promise((resolve, reject) => {
    const py = spawn('python3', ['src/adapters/torch_adapter_stub.py', Buffer.from(prompt).toString('base64')]);
    let out = '';
    py.stdout.on('data', (d) => (out += d.toString()));
    py.on('close', (code) => {
      if (code === 0) return resolve(JSON.parse(out));
      reject(new Error('torch stub failed'));
    });
  });
}

module.exports = { infer };