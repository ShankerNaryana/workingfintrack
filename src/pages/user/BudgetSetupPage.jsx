import { useState } from 'react';
import AppShell from '../../components/AppShell';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/user/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/user/transactions', label: 'Transactions', icon: '💸' },
  { to: '/user/budget', label: 'Budget Setup', icon: '📒' },
  { to: '/user/summary', label: 'Monthly Summary', icon: '📊' }
];

export default function BudgetSetupPage() {
  const { currentUser, dbState, updateUserFinance, addCategory } = useAuth();
  const user = dbState.users.find((item) => item.id === currentUser.id) || currentUser;
  const [form, setForm] = useState({ income: user.income || 0, savings: user.savings || 0, budget: user.budget || 0 });
  const [category, setCategory] = useState('');

  const handleFinance = (e) => {
    e.preventDefault();
    updateUserFinance(form);
  };

  const handleCategory = (e) => {
    e.preventDefault();
    if (!category.trim()) return;
    addCategory(category.trim());
    setCategory('');
  };

  return (
    <AppShell title="Budget Planning" subtitle="Set budget, income, savings, and add expense categories." links={links}>
      <div className="grid-2">
        <form className="glass-card form-card" onSubmit={handleFinance}>
          <h3>Finance Setup</h3>
          <label>Monthly Income</label>
          <input type="number" value={form.income} onChange={(e) => setForm({ ...form, income: e.target.value })} />
          <label>Target Savings</label>
          <input type="number" value={form.savings} onChange={(e) => setForm({ ...form, savings: e.target.value })} />
          <label>Expense Budget</label>
          <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
          <button className="btn btn-primary">Update Finance</button>
        </form>

        <div className="glass-card">
          <h3>Expense Categories</h3>
          <form onSubmit={handleCategory} className="inline-form">
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Add new category" />
            <button className="btn btn-secondary">Add</button>
          </form>
          <div className="chip-wrap">
            {dbState.categories.map((item) => <span className="chip" key={item}>{item}</span>)}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
