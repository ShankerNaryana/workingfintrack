export const defaultCategories = [
  'Food',
  'Transport',
  'Health',
  'Education',
  'Bills',
  'Shopping',
  'Entertainment',
  'Rent',
  'Savings'
];

export const seedUsers = [
  {
    id: 'u1001',
    fullName: 'Akhil User',
    email: 'user@fintrack.com',
    password: '1234',
    role: 'user',
    advisorId: 'a2001',
    income: 65000,
    savings: 12000,
    budget: 30000,
    transactions: [
      { id: 't1', type: 'income', title: 'Salary', amount: 65000, category: 'Income', date: '2026-03-01' },
      { id: 't2', type: 'expense', title: 'House Rent', amount: 12000, category: 'Rent', date: '2026-03-03' },
      { id: 't3', type: 'expense', title: 'Groceries', amount: 4500, category: 'Food', date: '2026-03-06' },
      { id: 't4', type: 'expense', title: 'Bus Pass', amount: 1800, category: 'Transport', date: '2026-03-08' }
    ],
    suggestions: [
      { id: 's1', title: 'Reduce transport cost', message: 'Use monthly transport passes and track daily travel spending.' },
      { id: 's2', title: 'Emergency fund', message: 'Move at least 10% of monthly income into emergency savings.' }
    ],
    reports: [
      { id: 'r1', title: 'March Finance Review', summary: 'Your spending is healthy, but food and transport costs can be optimized.' }
    ]
  },
  {
    id: 'u1002',
    fullName: 'Meena User',
    email: 'meena@fintrack.com',
    password: '1234',
    role: 'user',
    advisorId: 'a2002',
    income: 54000,
    savings: 8000,
    budget: 24000,
    transactions: [
      { id: 't5', type: 'income', title: 'Salary', amount: 54000, category: 'Income', date: '2026-03-01' },
      { id: 't6', type: 'expense', title: 'Medical', amount: 3500, category: 'Health', date: '2026-03-05' }
    ],
    suggestions: [],
    reports: []
  }
];

export const seedAdvisors = [
  { id: 'a2001', fullName: 'Riya Advisor', email: 'advisor@fintrack.com', password: '1234', role: 'advisor', specialization: 'Savings Planning' },
  { id: 'a2002', fullName: 'Kiran Advisor', email: 'kiran@fintrack.com', password: '1234', role: 'advisor', specialization: 'Debt & Budgeting' }
];

export const seedAdmins = [
  { id: 'ad3001', fullName: 'System Admin', email: 'admin@fintrack.com', password: '1234', role: 'admin' }
];
