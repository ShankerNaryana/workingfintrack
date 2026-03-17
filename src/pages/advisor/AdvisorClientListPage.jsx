import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/advisor/dashboard', label: 'Dashboard', icon: '📈' },
  { to: '/advisor/clients', label: 'Assigned Users', icon: '🧑‍🤝‍🧑' }
];

export default function AdvisorClientListPage() {
  const { currentUser, dbState } = useAuth();
  const clients = dbState.users.filter((user) => user.advisorId === currentUser.id);

  return (
    <AppShell title="Assigned Users" subtitle="Users mapped by admin are listed here." links={links}>
      <div className="glass-card">
        {clients.length === 0 && <p className="muted">No users assigned yet.</p>}
        {clients.map((user) => (
          <div className="list-row" key={user.id}>
            <div>
              <strong>{user.fullName}</strong>
              <small className="muted">Income ₹{user.income || 0} • Budget ₹{user.budget || 0}</small>
            </div>
            <Link className="btn btn-secondary" to={`/advisor/clients/${user.id}`}>Open</Link>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
