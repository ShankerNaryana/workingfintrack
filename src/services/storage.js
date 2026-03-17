import { defaultCategories, seedAdvisors, seedAdmins, seedUsers } from '../data/mockData';

const DB_KEY = 'fintrack-db';
const SESSION_KEY = 'fintrack-session';

const initialDb = {
  users: seedUsers,
  advisors: seedAdvisors,
  admins: seedAdmins,
  categories: defaultCategories
};

export function getDb() {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    localStorage.setItem(DB_KEY, JSON.stringify(initialDb));
    return initialDb;
  }
  return JSON.parse(raw);
}

export function saveDb(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
