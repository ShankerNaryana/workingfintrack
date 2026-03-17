import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleRoutes = {
  user: '/user/dashboard',
  admin: '/admin/dashboard',
  advisor: '/advisor/dashboard'
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', role: 'user' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const user = await login(form);
      navigate(roleRoutes[user.role]);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero glass-card">
        <span className="hero-tag">Finance • Budget • Advisory</span>
        <h1>Welcome to FinTrack</h1>
        <p>
          A colorful and clean frontend for login, registration, finance tracking, advisor suggestions,
          and admin management.
        </p>
        <div className="demo-box">
          <strong>Demo login</strong>
          <p>User: user@fintrack.com / 1234</p>
          <p>Admin: admin@fintrack.com / 1234</p>
          <p>Advisor: advisor@fintrack.com / 1234</p>
        </div>
      </div>

      <form className="auth-card glass-card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <label>Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Enter email" />

        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter password" />

        <label>Login Type</label>
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="advisor">Advisor</option>
        </select>

        {error && <div className="alert error">{error}</div>}

        <button className="btn btn-primary" type="submit">Login Now</button>
        <p className="auth-switch">New user? <Link to="/register">Create account</Link></p>
      </form>
    </div>
  );
}
