import { useState } from 'react';
import { useParams } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/advisor/dashboard', label: 'Dashboard', icon: '📈' },
  { to: '/advisor/clients', label: 'Assigned Users', icon: '🧑‍🤝‍🧑' }
];

export default function AdvisorClientPage() {
  const { clientId } = useParams();
  const { dbState, addAdvisorNote } = useAuth();
  const client = dbState.users.find((user) => user.id === clientId);
  const [form, setForm] = useState({ reportTitle: '', reportSummary: '', suggestionTitle: '', suggestionMessage: '' });

  if (!client) {
    return <AppShell title="Client Not Found" subtitle="No assigned client record was found." links={links}><div className="glass-card">User not found.</div></AppShell>;
  }

  const expense = client.transactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <AppShell title={client.fullName} subtitle="Prepare report and suggestions for the selected user." links={links}>
      <div className="grid-2">
        <div className="glass-card">
          <h3>Client Snapshot</h3>
          <div className="list-row"><span>Income</span><strong>₹{client.income || 0}</strong></div>
          <div className="list-row"><span>Budget</span><strong>₹{client.budget || 0}</strong></div>
          <div className="list-row"><span>Savings</span><strong>₹{client.savings || 0}</strong></div>
          <div className="list-row"><span>Expenses</span><strong>₹{expense}</strong></div>
        </div>

        <form className="glass-card form-card" onSubmit={(e) => { e.preventDefault(); addAdvisorNote(client.id, form); setForm({ reportTitle: '', reportSummary: '', suggestionTitle: '', suggestionMessage: '' }); }}>
          <h3>Submit Report & Suggestion</h3>
          <label>Report Title</label>
          <input value={form.reportTitle} onChange={(e) => setForm({ ...form, reportTitle: e.target.value })} />
          <label>Report Summary</label>
          <textarea rows="3" value={form.reportSummary} onChange={(e) => setForm({ ...form, reportSummary: e.target.value })} />
          <label>Suggestion Title</label>
          <input value={form.suggestionTitle} onChange={(e) => setForm({ ...form, suggestionTitle: e.target.value })} />
          <label>Suggestion Message</label>
          <textarea rows="3" value={form.suggestionMessage} onChange={(e) => setForm({ ...form, suggestionMessage: e.target.value })} />
          <button className="btn btn-primary">Send to User</button>
        </form>
      </div>
    </AppShell>
  );
}
