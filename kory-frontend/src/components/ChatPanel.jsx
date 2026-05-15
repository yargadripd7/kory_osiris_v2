import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export default function ChatPanel() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const s = io(`${location.origin.replace(/^http/, 'ws')}/ws/chat`);
    s.on('connect', () => console.log('connected to chat'));
    s.on('message', (m) => setMessages((p) => [...p, m]));
    setSocket(s);
    return () => s.disconnect();
  }, []);

  function send() {
    if (!socket) return;
    const msg = { text, request_id: null };
    socket.emit('message', msg);
    setMessages((p) => [...p, { from: 'you', text }]);
    setText('');
  }

  return (
    <div>
      <h3>Public Chat — Mythos</h3>
      <div className="messages">{messages.map((m, i) => <div key={i}><b>{m.from}</b>: {m.text}</div>)}</div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}