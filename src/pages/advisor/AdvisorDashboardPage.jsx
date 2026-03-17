import AppShell from '../../components/AppShell';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/advisor/dashboard', label: 'Dashboard', icon: '📈' },
  { to: '/advisor/clients', label: 'Assigned Users', icon: '🧑‍🤝‍🧑' }
];

export default function AdvisorDashboardPage() {
  const { currentUser, dbState } = useAuth();
  const clients = dbState.users.filter((user) => user.advisorId === currentUser.id);
  const totalBudget = clients.reduce((sum, user) => sum + Number(user.budget || 0), 0);

  return (
    <AppShell title="Advisor Dashboard" subtitle="Review assigned users and provide reports and suggestions." links={links}>
      <section className="stats-grid">
        <StatCard label="Assigned Users" value={clients.length} helper="Auto assigned by admin" />
        <StatCard label="Combined Budget" value={`₹${totalBudget}`} helper="Tracked user budgets" />
        <StatCard label="Specialization" value={currentUser.specialization || 'General'} helper="Advisor focus area" />
      </section>

      <section className="glass-card">
        <h3>Advisor Work</h3>
        <p className="muted">You can open each assigned user and submit a financial report plus custom savings suggestions.</p>
      </section>
    </AppShell>
  );
}
