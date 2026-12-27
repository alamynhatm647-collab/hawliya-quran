import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.addEventListener('error', (e) => {
  const el = document.getElementById('root');
  if (el && !el.innerHTML.trim()) {
    el.innerHTML = <div style="color:#fde68a;background:#0c0a09;padding:24px;direction:ltr;font-family:monospace"><b>Error:</b> ${e.message}</div>;
  }
});

class SafeBoundary extends React.Component<{ children: React.ReactNode }, { err: string }> {
  state = { err: '' };
  static getDerivedStateFromError(error: Error) {
    return { err: error?.message || String(error) };
  }
  render() {
    if (this.state.err) {
      return (
        <div style={{ color: '#fde68a', background: '#0c0a09', padding: 24, direction: 'ltr', fontFamily: 'monospace' }}>
          <b>App Error:</b> {this.state.err}
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <SafeBoundary>
    <App />
  </SafeBoundary>
);
