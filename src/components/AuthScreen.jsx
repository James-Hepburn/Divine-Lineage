import React, { useState } from 'react';
import { registerUser, loginUser } from '../utils/localAuth';
import './AuthScreen.css';

export default function AuthScreen({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const result = isSignUp
      ? await registerUser(username, password)
      : await loginUser(username, password);

    setLoading(false);

    if (result.success) {
      onLoginSuccess(username);
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">DIVINE LINEAGE</h1>
        <p className="auth-subtitle">Pantheon Card Tactics</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="auth-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="auth-input"
          />

          {errorMsg && <p className="auth-error">{errorMsg}</p>}

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Enter Arena'}
          </button>
        </form>

        <button
          className="auth-toggle"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setErrorMsg('');
          }}
        >
          {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Register'}
        </button>
      </div>
    </div>
  );
}