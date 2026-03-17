import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegistrationPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'user' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      setError('');
      setMessage('Registration successful. Please login.');
      setTimeout(() => navigate('/login'), 800);
    } catch (err) {
      setMessage('');
      setError(err.message);
    }
  };

  return (
    <div className="auth-page register-page">
      <form className="auth-card glass-card" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <label>Full Name</label>
        <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Enter full name" />

        <label>Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Enter email" />

        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Create password" />

        <label>Account Type</label>
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="user">User</option>
        </select>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        <button className="btn btn-primary" type="submit">Create Account</button>
        <p className="auth-switch">Already registered? <Link to="/login">Back to login</Link></p>
      </form>
    </div>
  );
}
