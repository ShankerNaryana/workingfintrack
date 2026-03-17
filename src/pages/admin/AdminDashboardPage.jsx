import AppShell from '../../components/AppShell';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '🛠️' },
  { to: '/admin/users', label: 'Users & Advisors', icon: '👥' },
  { to: '/admin/categories', label: 'Categories', icon: '🗂️' }
];

export default function AdminDashboardPage() {
  const { dbState } = useAuth();
  const assignedUsers = dbState.users.filter((user) => user.advisorId).length;

  return (
    <AppShell title="Admin Dashboard" subtitle="Control users, advisors, assignments, and platform categories." links={links}>
      <section className="stats-grid">
        <StatCard label="Total Users" value={dbState.users.length} helper="Registered users" />
        <StatCard label="Total Advisors" value={dbState.advisors.length} helper="Active advisors" />
        <StatCard label="Assigned Users" value={assignedUsers} helper="Users mapped to advisor" />
        <StatCard label="Categories" value={dbState.categories.length} helper="Expense categories" />
      </section>

      <section className="glass-card">
        <h3>Admin Controls</h3>
        <div className="chip-wrap">
          <span className="chip">Manage user records</span>
          <span className="chip">Create advisor profiles</span>
          <span className="chip">Assign users to advisors</span>
          <span className="chip">Maintain categories</span>
        </div>
      </section>
    </AppShell>
  );
}
