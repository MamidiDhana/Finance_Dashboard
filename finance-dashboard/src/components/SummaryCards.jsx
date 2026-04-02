export default function SummaryCards({ transactions }) {
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <section className="summary-grid">
      <article className="summary-card income">
        <p>Total Income</p>
        <h2>{formatCurrency(income)}</h2>
        <small>All incoming transactions</small>
      </article>

      <article className="summary-card expense">
        <p>Total Expense</p>
        <h2>{formatCurrency(expense)}</h2>
        <small>All outgoing transactions</small>
      </article>

      <article className="summary-card balance">
        <p>Total Balance</p>
        <h2>{formatCurrency(balance)}</h2>
        <small>Income minus expenses</small>
      </article>
    </section>
  );
}