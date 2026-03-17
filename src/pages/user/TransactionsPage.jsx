import { useState, useEffect } from "react";
import AppShell from "../../components/AppShell";
import TransactionService from "../../services/TransactionService";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/user/dashboard", label: "Dashboard", icon: "🏠" },
  { to: "/user/transactions", label: "Transactions", icon: "💸" },
  { to: "/user/budget", label: "Budget Setup", icon: "📒" },
  { to: "/user/summary", label: "Monthly Summary", icon: "📊" },
];

export default function TransactionsPage() {
  const { currentUser } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: "",
  });

  useEffect(() => {
    if (!currentUser?.id) return;
    loadTransactions(currentUser.id);
  }, [currentUser]);

  const loadTransactions = (userId) => {
    TransactionService.getTransactionsByUser(userId)
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error("GET ERROR:", err));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!currentUser?.id) return;

    const newTransaction = {
      description: form.title,
      amount: Number(form.amount),
      type: form.type.toUpperCase(),
      category: form.category,
      date: form.date,
      userId: currentUser.id,
    };

    TransactionService.addTransaction(newTransaction)
      .then(() => {
        loadTransactions(currentUser.id);
        setForm({
          title: "",
          amount: "",
          type: "expense",
          category: "",
          date: "",
        });
      })
      .catch((err) => console.error("POST ERROR:", err));
  };

  return (
    <AppShell title="Transactions" links={links}> {/* ✅ Pass links here */}
      <div className="grid-2">
        <form onSubmit={onSubmit}>
          <h3>Add Transaction</h3>

          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <button>Save</button>
        </form>

        <div>
          <h3>Transactions</h3>

          {transactions.length === 0 ? (
            <p>No transactions found</p>
          ) : (
            transactions.map((t) => (
              <div key={t.id}>
                <b>{t.description}</b>
                <p>{t.type} | {t.category} | {t.date}</p>
                <p>₹{t.amount}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
}