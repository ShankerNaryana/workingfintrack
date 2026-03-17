import { useState, useEffect } from 'react';
import AppShell from '../../components/AppShell';
import StatCard from '../../components/StatCard';
import ProgressBar from '../../components/ProgressBar';
import { useAuth } from '../../context/AuthContext';
import TransactionService from '../../services/TransactionService';
import UserService from '../../services/UserService'; // optional, if you want fresh user data

const links = [
  { to: '/user/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/user/transactions', label: 'Transactions', icon: '💸' },
  { to: '/user/budget', label: 'Budget Setup', icon: '📒' },
  { to: '/user/summary', label: 'Monthly Summary', icon: '📊' }
];

export default function UserDashboardPage() {
  const { currentUser } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(currentUser); // optional, to store fresh data from backend

  // Load transactions from backend
  useEffect(() => {
    if (!currentUser) return;

    const userId = currentUser.id; // assuming your backend uses string IDs
    TransactionService.getTransactionsByUser(userId)
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error('Failed to load transactions:', err));

    // Optional: fetch latest user info from backend
    // UserService.getUserById(userId)
    //   .then((res) => setUser(res.data))
    //   .catch((err) => console.error('Failed to load user:', err));

  }, [currentUser]);

  // Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <AppShell
      title={`Hi, ${user.fullName}`}
      subtitle="Track your budget, income, expenses, and savings with clear indicators."
      links={links}
    >
      <section className="stats-grid">
        <StatCard label="Total Income" value={`₹${totalIncome}`} helper="Current recorded income" />
        <StatCard label="Total Expenses" value={`₹${totalExpense}`} helper="Current recorded expenses" />
        <StatCard label="Savings" value={`₹${user.savings || 0}`} helper="Your planned savings" />
        <StatCard label="Net Balance" value={`₹${balance}`} helper="Income minus expenses" />
      </section>

      <section className="two-col">
        <ProgressBar label="Expense Indicator" value={totalExpense} max={user.budget || 1} tone="danger" />
        <ProgressBar label="Income Indicator" value={totalIncome} max={(user.budget || 1) + (user.savings || 0) + 20000} tone="success" />
      </section>

      <section className="grid-2">
        <div className="glass-card">
          <h3>Recent Expenses</h3>
          {transactions.filter((t) => t.type === 'EXPENSE').slice(0, 5).map((item) => (
            <div className="list-row" key={item.id}>
              <div>
                <strong>{item.description}</strong>
                <small className="muted">{item.category} • {item.date}</small>
              </div>
              <span>₹{item.amount}</span>
            </div>
          ))}
          {transactions.filter((t) => t.type === 'EXPENSE').length === 0 && <p className="muted">No expenses yet.</p>}
        </div>

        <div className="glass-card">
          <h3>Advisor Suggestions</h3>
          {(user.suggestions || []).length === 0 && <p className="muted">No suggestions yet.</p>}
          {(user.suggestions || []).map((item) => (
            <div className="note-card" key={item.id}>
              <strong>{item.title}</strong>
              <p>{item.message}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}