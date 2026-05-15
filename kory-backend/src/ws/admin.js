const { verifyToken } = require('../auth/jwt');
const { appendAudit } = require('../db/audit_store');

module.exports = function (nsp) {
  nsp.use((socket, next) => {
    const token = socket.handshake.query?.token;
    const payload = verifyToken(token);
    if (!payload || payload.role !== 'admin') return next(new Error('Unauthorized'));
    socket.admin = payload;
    next();
  });

  nsp.on('connection', (socket) => {
    console.log('admin connected', socket.admin.sub);
    socket.emit('audit:initial', { message: 'welcome admin', admin: socket.admin });
    socket.on('approve', async (data) => {
      await appendAudit({ type: 'admin_approve', actor: socket.admin.sub, meta: data });
      nsp.emit('audit:event', { type: 'approved', meta: data });
    });
  });
};