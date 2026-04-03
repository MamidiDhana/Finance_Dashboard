import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { fetchMockTransactions } from "./data";
import RoleSwitcher from "./components/RoleSwitcher";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import AddTransaction from "./components/AddTransaction";
import Insights from "./components/Insights";
import SmartAlerts from "./components/SmartAlerts";
import TransactionTable from "./components/TransactionTable";

const STORAGE_KEYS = {
  role: "fd-role",
  theme: "fd-theme",
  transactions: "fd-transactions",
};

function readStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function getStoredTransactions() {
  const savedTransactions = readStorage(STORAGE_KEYS.transactions, null);
  return Array.isArray(savedTransactions) ? savedTransactions : null;
}

function App() {
  const [role, setRole] = useState(() =>
    readStorage(STORAGE_KEYS.role, "viewer"),
  );
  const [theme, setTheme] = useState(() =>
    readStorage(STORAGE_KEYS.theme, "light"),
  );
  const [transactions, setTransactions] = useState(() => getStoredTransactions() ?? []);
  const [isLoading, setIsLoading] = useState(() => getStoredTransactions() === null);
  const [monthlyGoalPercent, setMonthlyGoalPercent] = useState(20);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    month: "all",
    minAmount: "",
    maxAmount: "",
    sortBy: "date-desc",
    groupBy: "none",
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.role, JSON.stringify(role));
  }, [role]);

  useEffect(() => {
    if (!isLoading) return;

    let mounted = true;
    fetchMockTransactions().then((response) => {
      if (!mounted) return;
      setTransactions(response);
      setIsLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [isLoading]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.transactions,
      JSON.stringify(transactions),
    );
  }, [transactions]);

  const displayedTransactions = useMemo(() => {
    let next = [...transactions];

    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      next = next.filter(
        (item) =>
          item.category.toLowerCase().includes(query) ||
          item.type.toLowerCase().includes(query),
      );
    }

    if (filters.type !== "all") {
      next = next.filter((item) => item.type === filters.type);
    }

    if (filters.category !== "all") {
      next = next.filter((item) => item.category === filters.category);
    }

    if (filters.month !== "all") {
      next = next.filter((item) => item.date.startsWith(filters.month));
    }

    if (filters.minAmount) {
      next = next.filter((item) => item.amount >= Number(filters.minAmount));
    }

    if (filters.maxAmount) {
      next = next.filter((item) => item.amount <= Number(filters.maxAmount));
    }

    next.sort((a, b) => {
      if (filters.sortBy === "amount-asc") return a.amount - b.amount;
      if (filters.sortBy === "amount-desc") return b.amount - a.amount;
      if (filters.sortBy === "date-asc") {
        return new Date(a.date) - new Date(b.date);
      }
      return new Date(b.date) - new Date(a.date);
    });

    return next;
  }, [transactions, filters]);

  const allMonths = useMemo(
    () => ["all", ...new Set(transactions.map((item) => item.date.slice(0, 7)))],
    [transactions],
  );

  const handleSaveTransaction = (payload) => {
    if (editingTransaction) {
      setTransactions((current) =>
        current.map((item) =>
          item.id === editingTransaction.id ? { ...payload, id: item.id } : item,
        ),
      );
      setEditingTransaction(null);
      return;
    }

    setTransactions((current) => {
      const nextId =
        current.length > 0 ? Math.max(...current.map((item) => item.id)) + 1 : 1;
      return [...current, { ...payload, id: nextId }];
    });
  };

  const handleDelete = (id) => {
    setTransactions((current) => current.filter((item) => item.id !== id));
    if (editingTransaction && editingTransaction.id === id) {
      setEditingTransaction(null);
    }
  };

  const handleExport = (format) => {
    const fileName = `transactions-${new Date().toISOString().slice(0, 10)}`;

    if (format === "json") {
      const blob = new Blob([JSON.stringify(displayedTransactions, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${fileName}.json`;
      link.click();
      URL.revokeObjectURL(url);
      return;
    }

    const headers = ["id", "date", "amount", "category", "type"];
    const csvRows = [
      headers.join(","),
      ...displayedTransactions.map((item) =>
        [item.id, item.date, item.amount, item.category, item.type]
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      ),
    ];

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileName}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-app">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Personal Finance Workspace</p>
          <h1>Finance Dashboard</h1>
          <p className="subtitle">
            Track cash flow, explore spending trends, and uncover useful
            insights.
          </p>
        </div>
        <div className="top-controls">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
          <RoleSwitcher role={role} onRoleChange={setRole} />
        </div>
      </header>

      {isLoading ? (
        <section className="panel loading-panel">
          <p>Loading transactions from mock API...</p>
        </section>
      ) : null}

      {!isLoading ? <SummaryCards transactions={displayedTransactions} /> : null}
      {!isLoading ? <Charts transactions={displayedTransactions} /> : null}
      {!isLoading ? <Insights transactions={displayedTransactions} /> : null}
      {!isLoading ? (
        <SmartAlerts
          transactions={transactions}
          selectedMonth={filters.month}
          monthlyGoalPercent={monthlyGoalPercent}
          onGoalPercentChange={setMonthlyGoalPercent}
        />
      ) : null}

      <AddTransaction
        role={role}
        onSave={handleSaveTransaction}
        editingTransaction={editingTransaction}
        onCancelEdit={() => setEditingTransaction(null)}
      />

      <TransactionTable
        role={role}
        transactions={displayedTransactions}
        allTransactions={transactions}
        filters={filters}
        allMonths={allMonths}
        onFiltersChange={setFilters}
        onEdit={setEditingTransaction}
        onDelete={handleDelete}
        onExport={handleExport}
      />
    </div>
  );
}

export default App;