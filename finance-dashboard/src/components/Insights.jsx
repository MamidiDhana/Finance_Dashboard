function formatCurrency(value) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0,
	}).format(value);
}

function getHighestExpenseCategory(transactions) {
	const totals = transactions
		.filter((item) => item.type === "expense")
		.reduce((acc, item) => {
			acc[item.category] = (acc[item.category] || 0) + item.amount;
			return acc;
		}, {});

	const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
	if (!top) return "No expense data yet.";
	return `${top[0]} (${formatCurrency(top[1])})`;
}

function getMonthlyExpenseComparison(transactions) {
	const byMonth = transactions
		.filter((item) => item.type === "expense")
		.reduce((acc, item) => {
			const key = item.date.slice(0, 7);
			acc[key] = (acc[key] || 0) + item.amount;
			return acc;
		}, {});

	const months = Object.keys(byMonth).sort();
	if (months.length < 2) return "Not enough months to compare yet.";

	const latest = months[months.length - 1];
	const previous = months[months.length - 2];
	const change = byMonth[latest] - byMonth[previous];
	const direction = change >= 0 ? "up" : "down";

	return `${latest} is ${direction} by ${formatCurrency(Math.abs(change))} vs ${previous}.`;
}

function getCashflowObservation(transactions) {
	const income = transactions
		.filter((item) => item.type === "income")
		.reduce((sum, item) => sum + item.amount, 0);

	const expense = transactions
		.filter((item) => item.type === "expense")
		.reduce((sum, item) => sum + item.amount, 0);

	if (income === 0 && expense === 0) {
		return "No transactions yet. Add data to unlock insights.";
	}

	if (income === 0) {
		return "Only expenses recorded so far. Add income transactions to track savings rate.";
	}

	const savingsRate = ((income - expense) / income) * 100;
	return `Savings rate is ${savingsRate.toFixed(1)}%.`;
}

export default function Insights({ transactions }) {
	return (
		<section className="panel">
			<div className="panel-head">
				<h2>Insights</h2>
			</div>

			<div className="insights-grid">
				<article>
					<h3>Highest Spending Category</h3>
					<p>{getHighestExpenseCategory(transactions)}</p>
				</article>

				<article>
					<h3>Monthly Comparison</h3>
					<p>{getMonthlyExpenseComparison(transactions)}</p>
				</article>

				<article>
					<h3>Observation</h3>
					<p>{getCashflowObservation(transactions)}</p>
				</article>
			</div>
		</section>
	);
}
