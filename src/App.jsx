import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import UserDashboardPage from './pages/user/UserDashboardPage';
import TransactionsPage from './pages/user/TransactionsPage';
import BudgetSetupPage from './pages/user/BudgetSetupPage';
import MonthlySummaryPage from './pages/user/MonthlySummaryPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdvisorDashboardPage from './pages/advisor/AdvisorDashboardPage';
import AdvisorClientListPage from './pages/advisor/AdvisorClientListPage';
import AdvisorClientPage from './pages/advisor/AdvisorClientPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegistrationPage />} />

      <Route element={<ProtectedRoute allowedRoles={['user']} />}>
        <Route path="/user/dashboard" element={<UserDashboardPage />} />
        <Route path="/user/transactions" element={<TransactionsPage />} />
        <Route path="/user/budget" element={<BudgetSetupPage />} />
        <Route path="/user/summary" element={<MonthlySummaryPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/categories" element={<AdminCategoriesPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['advisor']} />}>
        <Route path="/advisor/dashboard" element={<AdvisorDashboardPage />} />
        <Route path="/advisor/clients" element={<AdvisorClientListPage />} />
        <Route path="/advisor/clients/:clientId" element={<AdvisorClientPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
