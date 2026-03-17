import { useState } from 'react';
import AppShell from '../../components/AppShell';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '🛠️' },
  { to: '/admin/users', label: 'Users & Advisors', icon: '👥' },
  { to: '/admin/categories', label: 'Categories', icon: '🗂️' }
];

export default function AdminCategoriesPage() {
  const { dbState, addCategory } = useAuth();
  const [category, setCategory] = useState('');

  return (
    <AppShell title="Category Management" subtitle="Admin can maintain expense categories for all users." links={links}>
      <div className="glass-card">
        <form className="inline-form" onSubmit={(e) => { e.preventDefault(); addCategory(category); setCategory(''); }}>
          <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Add category" />
          <button className="btn btn-primary">Add Category</button>
        </form>
        <div className="chip-wrap space-top">
          {dbState.categories.map((item) => <span key={item} className="chip">{item}</span>)}
        </div>
      </div>
    </AppShell>
  );
}
