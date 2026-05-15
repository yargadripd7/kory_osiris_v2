import React, { useState } from 'react';
import axios from 'axios';

export default function AdminPanel({ setToken }) {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  async function login() {
    try {
      const r = await axios.post(`${location.origin}/api/admin/login`, { password });
      setToken(r.data.token);
      setStatus('Logged in as Michael (immutable admin)');
    } catch (e) {
      setStatus('Login failed');
    }
  }

  return (
    <div>
      <h3>Admin Console — G.I.L. Guard</h3>
      <div>
        <input type="password" placeholder="Admin password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
      <div style={{ marginTop: 12 }}>{status}</div>
      <div style={{ marginTop: 12 }}>
        <h4>Approvals</h4>
        <p>Pending approvals will appear here in production.</p>
      </div>
    </div>
  );
}