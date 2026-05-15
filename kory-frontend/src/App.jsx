import React, { useState } from 'react';
import ChatPanel from './components/ChatPanel';
import AvatarPanel from './components/AvatarPanel';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [token, setToken] = useState(null);
  return (
    <div className="app-grid">
      <div className="left">
        <ChatPanel />
      </div>
      <div className="center">
        <AvatarPanel token={token} />
      </div>
      <div className="right">
        <AdminPanel setToken={setToken} />
      </div>
    </div>
  );
}