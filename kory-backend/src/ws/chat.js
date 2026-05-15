module.exports = function (nsp) {
  nsp.on('connection', (socket) => {
    console.log('chat client connected', socket.id);
    socket.on('message', (msg) => {
      // Echo + orchestrator call (simplified)
      nsp.emit('message', { from: 'kory', text: `Echo: ${msg.text}`, request_id: msg.request_id || null });
    });
  });
};