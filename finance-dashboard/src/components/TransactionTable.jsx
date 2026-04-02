function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function TransactionTable({
  role,
  transactions,
  allTransactions,
  filters,
  allMonths,
  onFiltersChange,
  onEdit,
  onDelete,
  onExport,
}) {
  const categories = [
    "all",
    ...new Set(allTransactions.map((item) => item.category)),
  ];

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Transactions</h2>
        <div className="export-actions">
          <button className="btn small" type="button" onClick={() => onExport("csv")}>Export CSV</button>
          <button className="btn small" type="button" onClick={() => onExport("json")}>Export JSON</button>
        </div>
      </div>

      <div className="filters-grid">
        <input
          value={filters.search}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              search: event.target.value,
            }))
          }
          type="text"
          placeholder="Search by category or type"
        />

        <select
          value={filters.type}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              type: event.target.value,
            }))
          }
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.category}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              category: event.target.value,
            }))
          }
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "all" ? "All Categories" : category}
            </option>
          ))}
        </select>

        <select
          value={filters.sortBy}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              sortBy: event.target.value,
            }))
          }
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Amount High to Low</option>
          <option value="amount-asc">Amount Low to High</option>
        </select>

        <select
          value={filters.month}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              month: event.target.value,
            }))
          }
        >
          {allMonths.map((month) => (
            <option key={month} value={month}>
              {month === "all" ? "All Months" : month}
            </option>
          ))}
        </select>

        <input
          value={filters.minAmount}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              minAmount: event.target.value,
            }))
          }
          type="number"
          min="0"
          placeholder="Min Amount"
        />

        <input
          value={filters.maxAmount}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              maxAmount: event.target.value,
            }))
          }
          type="number"
          min="0"
          placeholder="Max Amount"
        />

        <select
          value={filters.groupBy}
          onChange={(event) =>
            onFiltersChange((current) => ({
              ...current,
              groupBy: event.target.value,
            }))
          }
        >
          <option value="none">No Grouping</option>
          <option value="category">Group by Category</option>
          <option value="type">Group by Type</option>
          <option value="month">Group by Month</option>
        </select>
      </div>

      {filters.groupBy !== "none" && transactions.length > 0 ? (
        <div className="group-preview">
          {Object.entries(
            transactions.reduce((acc, item) => {
              const key =
                filters.groupBy === "month"
                  ? item.date.slice(0, 7)
                  : item[filters.groupBy];
              acc[key] = (acc[key] || 0) + item.amount;
              return acc;
            }, {}),
          )
            .sort((a, b) => b[1] - a[1])
            .map(([name, total]) => (
              <span key={name} className="group-pill">
                {name}: {formatCurrency(total)}
              </span>
            ))}
        </div>
      ) : null}

      <div className="table-wrap">
        <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            {role === "admin" ? <th>Actions</th> : null}
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={role === "admin" ? 5 : 4} className="empty-row">
                No transactions match your filters.
              </td>
            </tr>
          ) : (
            transactions.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{formatCurrency(item.amount)}</td>
                <td>{item.category}</td>
                <td>
                  <span
                    className={
                      item.type === "income" ? "pill income" : "pill expense"
                    }
                  >
                    {item.type}
                  </span>
                </td>
                {role === "admin" ? (
                  <td>
                    <div className="row-actions">
                      <button
                        className="btn small"
                        type="button"
                        onClick={() => onEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn small danger"
                        type="button"
                        onClick={() => onDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                ) : null}
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </section>
  );
}