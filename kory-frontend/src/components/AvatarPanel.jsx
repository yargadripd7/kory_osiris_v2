import React, { useEffect, useRef } from 'react';
import KoryAvatar from '../three/KoryAvatar';

export default function AvatarPanel({ token }) {
  const canvasRef = useRef();
  useEffect(() => {
    const avatar = new KoryAvatar(canvasRef.current);
    avatar.load('/models/kory_rocker.glb').catch(() => console.warn('avatar load failed'));
    const ws = new WebSocket(`${location.origin.replace(/^http/, 'ws')}/ws/avatar`);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === 'viseme') avatar.setViseme(msg.visemes);
      if (msg.type === 'expression') avatar.setExpression(msg.expression);
    };
    return () => ws.close();
  }, [token]);
  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
}