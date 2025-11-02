import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="app-shell">
      <div className="card">
        <h2>404 — Page Not Found</h2>
        <p className="muted">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="card" style={{ padding: '6px 12px', marginTop: 12 }}>
          Go back Home
        </Link>
      </div>
    </div>
  );
}
