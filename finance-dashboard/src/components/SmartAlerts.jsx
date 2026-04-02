function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getMonthToAnalyze(transactions, selectedMonth) {
  if (selectedMonth !== "all") return selectedMonth;
  const months = [...new Set(transactions.map((item) => item.date.slice(0, 7)))].sort();
  return months.length > 0 ? months[months.length - 1] : null;
}

export default function SmartAlerts({
  transactions,
  selectedMonth,
  monthlyGoalPercent,
  onGoalPercentChange,
}) {
  const month = getMonthToAnalyze(transactions, selectedMonth);

  if (!month) {
    return (
      <section className="panel">
        <div className="panel-head">
          <h2>Smart Alerts</h2>
        </div>
        <p className="empty-message">No data available for smart alerts yet.</p>
      </section>
    );
  }

  const monthItems = transactions.filter((item) => item.date.startsWith(month));
  const income = monthItems
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expense = monthItems
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const budgets = {
    Rent: 6000,
    Groceries: 3200,
    Transport: 2000,
    Utilities: 3000,
    Health: 2500,
    Dining: 2200,
    Entertainment: 1800,
  };

  const categoryExpenseTotals = monthItems
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

  const overspendingAlerts = Object.entries(categoryExpenseTotals)
    .filter(([category, total]) => budgets[category] && total > budgets[category])
    .sort((a, b) => b[1] - a[1]);

  const targetSavings = Math.max(0, (income * monthlyGoalPercent) / 100);
  const currentSavings = income - expense;
  const progress = targetSavings > 0 ? Math.min(100, (currentSavings / targetSavings) * 100) : 0;
  const isGoalReached = currentSavings >= targetSavings && targetSavings > 0;

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Smart Alerts</h2>
        <span className="alert-month">Month: {month}</span>
      </div>

      <div className="alerts-grid">
        <article className="alert-card">
          <h3>Overspending Warning</h3>
          {overspendingAlerts.length === 0 ? (
            <p className="alert-ok">No overspending detected against default category budgets.</p>
          ) : (
            <ul className="alert-list">
              {overspendingAlerts.map(([category, total]) => (
                <li key={category}>
                  <strong>{category}</strong> exceeded budget by {formatCurrency(total - budgets[category])}
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="alert-card">
          <h3>Monthly Goal Progress</h3>
          <label className="goal-input-wrap">
            Goal (% of income saved)
            <input
              type="number"
              min="5"
              max="80"
              value={monthlyGoalPercent}
              onChange={(event) => onGoalPercentChange(Number(event.target.value) || 0)}
            />
          </label>

          <p className="goal-text">
            Target: {formatCurrency(targetSavings)} | Current: {formatCurrency(currentSavings)}
          </p>

          <div className="goal-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.max(0, Math.round(progress))}>
            <div className="goal-fill" style={{ width: `${Math.max(0, progress)}%` }} />
          </div>

          <p className={isGoalReached ? "alert-ok" : "alert-warn"}>
            {isGoalReached
              ? "Great work! You reached your monthly savings goal."
              : "Goal not reached yet. Consider reducing non-essential spending."}
          </p>
        </article>
      </div>
    </section>
  );
}
