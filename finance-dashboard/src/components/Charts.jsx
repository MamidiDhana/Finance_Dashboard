import {
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

const COLORS = ["#1f7a8c", "#bfdbf7", "#ff7d00", "#7cb518", "#a44a3f"];

function getTrendData(transactions) {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let runningBalance = 0;

  return sorted.map((item) => {
    runningBalance += item.type === "income" ? item.amount : -item.amount;
    return {
      date: item.date,
      balance: runningBalance,
    };
  });
}

function getExpenseBreakdown(transactions) {
  const totals = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

  return Object.entries(totals).map(([name, value]) => ({ name, value }));
}

function tooltipFormatter(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Charts({ transactions }) {
  const trendData = getTrendData(transactions);
  const expenseData = getExpenseBreakdown(transactions);

  return (
    <section className="charts-grid">
      <article className="panel chart-panel">
        <div className="panel-head">
          <h2>Balance Trend</h2>
        </div>

        {trendData.length === 0 ? (
          <p className="empty-message">No data available for trend chart.</p>
        ) : (
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trendData}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={tooltipFormatter} />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#1f7a8c"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>

      <article className="panel chart-panel">
        <div className="panel-head">
          <h2>Spending Breakdown</h2>
        </div>

        {expenseData.length === 0 ? (
          <p className="empty-message">No expenses to visualize yet.</p>
        ) : (
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={expenseData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                >
                  {expenseData.map((entry, index) => (
                    <Cell
                      key={`${entry.name}-${entry.value}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={tooltipFormatter} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>
    </section>
  );
}