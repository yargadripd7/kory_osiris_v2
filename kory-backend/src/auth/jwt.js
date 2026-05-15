const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.KORY_JWT_SECRET || 'dev_secret_change_me';
const JWT_EXP = process.env.KORY_JWT_EXP || '8h';

function signAdmin(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXP });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

module.exports = { signAdmin, verifyToken };