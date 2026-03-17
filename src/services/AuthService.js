import HttpService from './HttpService';
import { clearSession, generateId, getDb, getSession, saveDb, saveSession } from './storage';

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

function findUserByCredentials(db, email, password, role) {
  const pools = [db.users, db.advisors, db.admins].flat();
  return pools.find((item) => item.email === email && item.password === password && item.role === role);
}

const AuthService = {
  async login({ email, password, role }) {
    const db = getDb();
    const user = findUserByCredentials(db, email, password, role);
    if (!user) {
      throw new Error('Invalid credentials for selected role.');
    }
    const session = sanitizeUser(user);
    saveSession(session);
    return HttpService.post(session);
  },

  async register({ fullName, email, password, role = 'user' }) {
    const db = getDb();
    const exists = [db.users, db.advisors, db.admins].flat().some((item) => item.email === email);
    if (exists) {
      throw new Error('Email already registered.');
    }
    const newUser = {
      id: generateId('u'),
      fullName,
      email,
      password,
      role,
      income: 0,
      savings: 0,
      budget: 0,
      advisorId: null,
      transactions: [],
      suggestions: [],
      reports: []
    };
    db.users.push(newUser);
    saveDb(db);
    return HttpService.post(sanitizeUser(newUser));
  },

  getCurrentUser() {
    return getSession();
  },

  logout() {
    clearSession();
  }
};

export default AuthService;
