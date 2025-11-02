import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div className="app-shell">
      <div className="card" style={{ textAlign: 'center' }}>
        <h2>Login</h2>
        {user ? (
          <>
            <p className="muted">Signed in as {user.name}</p>
            <button onClick={logout} className="card" style={{ padding: '8px 12px' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <p className="muted">Sign in with your Google account to continue.</p>
            <button onClick={login} className="card" style={{ padding: '8px 12px' }}>
              Sign in with Google
            </button>
          </>
        )}
      </div>
    </div>
  );
}
