import { useState } from 'react';
import AppShell from '../../components/AppShell';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '🛠️' },
  { to: '/admin/users', label: 'Users & Advisors', icon: '👥' },
  { to: '/admin/categories', label: 'Categories', icon: '🗂️' }
];

export default function AdminUsersPage() {
  const { dbState, assignAdvisor, addAdvisor } = useAuth();
  const [advisorForm, setAdvisorForm] = useState({ fullName: '', email: '', specialization: '', password: '1234' });

  const submitAdvisor = (e) => {
    e.preventDefault();
    addAdvisor(advisorForm);
    setAdvisorForm({ fullName: '', email: '', specialization: '', password: '1234' });
  };

  return (
    <AppShell title="Users & Advisors" subtitle="Admin can control user data and assign users to advisors." links={links}>
      <div className="grid-2">
        <div className="glass-card">
          <h3>User Assignment</h3>
          {dbState.users.map((user) => (
            <div className="assignment-row" key={user.id}>
              <div>
                <strong>{user.fullName}</strong>
                <small className="muted">{user.email}</small>
              </div>
              <select value={user.advisorId || ''} onChange={(e) => assignAdvisor(user.id, e.target.value)}>
                <option value="">Assign advisor</option>
                {dbState.advisors.map((advisor) => (
                  <option key={advisor.id} value={advisor.id}>{advisor.fullName}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <form className="glass-card form-card" onSubmit={submitAdvisor}>
          <h3>Add Advisor</h3>
          <label>Advisor Name</label>
          <input value={advisorForm.fullName} onChange={(e) => setAdvisorForm({ ...advisorForm, fullName: e.target.value })} />
          <label>Email</label>
          <input value={advisorForm.email} onChange={(e) => setAdvisorForm({ ...advisorForm, email: e.target.value })} />
          <label>Specialization</label>
          <input value={advisorForm.specialization} onChange={(e) => setAdvisorForm({ ...advisorForm, specialization: e.target.value })} />
          <label>Password</label>
          <input value={advisorForm.password} onChange={(e) => setAdvisorForm({ ...advisorForm, password: e.target.value })} />
          <button className="btn btn-primary">Create Advisor</button>
        </form>
      </div>
    </AppShell>
  );
}
