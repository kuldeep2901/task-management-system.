import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth.api';
import { clearStoredToken, setStoredToken } from '../hooks/useAuth';
import { setAuthHeader } from '../api/client';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      clearStoredToken();
      const data = await registerUser({ name, email, password });
      setStoredToken(data.token);
      setAuthHeader(data.token);
      navigate('/tasks');
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Register</h1>
        {error && <div className="error">{error}</div>}
        <form onSubmit={onSubmit} className="form">
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </label>
          <label>
            Password
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          </label>
          <button disabled={loading} type="submit">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>
        <p className="muted">
          Have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

