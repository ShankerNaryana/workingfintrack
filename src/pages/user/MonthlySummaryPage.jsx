import AppShell from '../../components/AppShell';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/user/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/user/transactions', label: 'Transactions', icon: '💸' },
  { to: '/user/budget', label: 'Budget Setup', icon: '📒' },
  { to: '/user/summary', label: 'Monthly Summary', icon: '📊' }
];

export default function MonthlySummaryPage() {
  const { currentUser, dbState } = useAuth();
  const user = dbState.users.find((item) => item.id === currentUser.id) || currentUser;
  const income = user.transactions?.filter((t) => t.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0) || 0;
  const expense = user.transactions?.filter((t) => t.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0) || 0;
  const remaining = income - expense;

  return (
    <AppShell title="Monthly Summary" subtitle="Quick monthly overview and advisor reports." links={links}>
      <div className="summary-banner glass-card">
        <div>
          <h2>Budget vs Actual</h2>
          <p>Budget: ₹{user.budget || 0}</p>
          <p>Actual Expense: ₹{expense}</p>
          <p>Remaining Balance: ₹{remaining}</p>
        </div>
        <div className="summary-score">{expense <= (user.budget || 0) ? 'On Track' : 'Over Budget'}</div>
      </div>

      <div className="grid-2">
        <div className="glass-card">
          <h3>Advisor Reports</h3>
          {(user.reports || []).length === 0 && <p className="muted">No reports yet.</p>}
          {(user.reports || []).map((item) => (
            <div className="note-card" key={item.id}>
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
            </div>
          ))}
        </div>

        <div className="glass-card">
          <h3>Category Breakdown</h3>
          {[...new Set(user.transactions?.filter((t) => t.type === 'expense').map((item) => item.category) || [])].map((category) => {
            const total = user.transactions.filter((item) => item.type === 'expense' && item.category === category).reduce((sum, item) => sum + Number(item.amount), 0);
            return (
              <div className="list-row" key={category}>
                <span>{category}</span>
                <strong>₹{total}</strong>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
