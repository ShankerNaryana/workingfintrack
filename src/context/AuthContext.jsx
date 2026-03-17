import { createContext, useContext, useMemo, useState } from 'react';
import AuthService from '../services/AuthService';
import { generateId, getDb, saveDb } from '../services/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(AuthService.getCurrentUser());
  const [dbState, setDbState] = useState(getDb());

  const refreshDb = () => setDbState(getDb());

  const login = async (payload) => {
    const user = await AuthService.login(payload);
    setCurrentUser(user);
    refreshDb();
    return user;
  };

  const register = async (payload) => {
    const response = await AuthService.register(payload);
    refreshDb();
    return response;
  };

  const logout = () => {
    AuthService.logout();
    setCurrentUser(null);
  };

  const updateUserFinance = ({ income, savings, budget }) => {
    const db = getDb();
    const target = db.users.find((user) => user.id === currentUser.id);
    if (!target) return;
    target.income = Number(income);
    target.savings = Number(savings);
    target.budget = Number(budget);
    saveDb(db);
    const updated = { ...currentUser, income: target.income, savings: target.savings, budget: target.budget };
    setCurrentUser(updated);
    setDbState(db);
  };

  const addTransaction = (transaction) => {
    const db = getDb();
    const target = db.users.find((user) => user.id === currentUser.id);
    if (!target) return;
    target.transactions.unshift({ id: generateId('txn'), ...transaction, amount: Number(transaction.amount) });
    saveDb(db);
    setDbState(db);
  };

  const addCategory = (category) => {
    const db = getDb();
    if (!db.categories.includes(category)) {
      db.categories.push(category);
      saveDb(db);
      setDbState(db);
    }
  };

  const assignAdvisor = (userId, advisorId) => {
    const db = getDb();
    const target = db.users.find((user) => user.id === userId);
    if (!target) return;
    target.advisorId = advisorId;
    saveDb(db);
    setDbState(db);
  };

  const addAdvisor = (advisor) => {
    const db = getDb();
    db.advisors.push({
      id: generateId('adv'),
      role: 'advisor',
      password: advisor.password || '1234',
      ...advisor
    });
    saveDb(db);
    setDbState(db);
  };

  const addAdvisorNote = (userId, payload) => {
    const db = getDb();
    const target = db.users.find((user) => user.id === userId);
    if (!target) return;
    target.reports.unshift({ id: generateId('rep'), title: payload.reportTitle, summary: payload.reportSummary });
    target.suggestions.unshift({ id: generateId('sug'), title: payload.suggestionTitle, message: payload.suggestionMessage });
    saveDb(db);
    setDbState(db);
  };

  const value = useMemo(() => ({
    currentUser,
    dbState,
    login,
    register,
    logout,
    refreshDb,
    updateUserFinance,
    addTransaction,
    addCategory,
    assignAdvisor,
    addAdvisor,
    addAdvisorNote
  }), [currentUser, dbState]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
