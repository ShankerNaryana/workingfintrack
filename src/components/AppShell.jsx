import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppShell({ title, subtitle, links = [], children }) {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="shell">
      <aside className="sidebar glass-card">
        <div>
          <div className="brand">💰 FinTrack</div>
          <p className="muted">Smart finance dashboard for users, admin, and advisors.</p>
        </div>

        <nav className="nav-list">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="profile-box">
          <div className="avatar">{currentUser?.fullName?.[0] || 'F'}</div>
          <div>
            <div className="profile-name">{currentUser?.fullName}</div>
            <div className="pill">{currentUser?.role}</div>
          </div>
        </div>

        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </aside>

      <main className="content">
        <div className="page-header glass-card">
          <div>
            <h1>{title}</h1>
            <p className="muted">{subtitle}</p>
          </div>
          <div className="header-badge">Plan • Track • Improve</div>
        </div>

        {children}
      </main>
    </div>
  );
}
