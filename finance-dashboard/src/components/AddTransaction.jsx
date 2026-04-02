import { useEffect, useMemo, useState } from "react";

const emptyState = {
	date: "",
	amount: "",
	category: "",
	type: "expense",
};

export default function AddTransaction({
	role,
	onSave,
	editingTransaction,
	onCancelEdit,
}) {
	const [form, setForm] = useState(emptyState);

	const isEditing = useMemo(() => Boolean(editingTransaction), [editingTransaction]);

	useEffect(() => {
		if (!editingTransaction) {
			setForm(emptyState);
			return;
		}

		setForm({
			date: editingTransaction.date,
			amount: String(editingTransaction.amount),
			category: editingTransaction.category,
			type: editingTransaction.type,
		});
	}, [editingTransaction]);

	if (role !== "admin") {
		return (
			<section className="panel muted-panel">
				<h2>Admin Actions</h2>
				<p>
					Switch to Admin mode to add or edit transactions. Viewer mode is
					read-only.
				</p>
			</section>
		);
	}

	const handleSubmit = (event) => {
		event.preventDefault();

		if (!form.date || !form.amount || !form.category.trim()) return;

		onSave({
			date: form.date,
			amount: Number(form.amount),
			category: form.category.trim(),
			type: form.type,
		});

		setForm(emptyState);
	};

	return (
		<section className="panel">
			<div className="panel-head">
				<h2>{isEditing ? "Edit Transaction" : "Add Transaction"}</h2>
			</div>

			<form className="transaction-form" onSubmit={handleSubmit}>
				<label>
					Date
					<input
						type="date"
						value={form.date}
						onChange={(event) =>
							setForm((current) => ({ ...current, date: event.target.value }))
						}
						required
					/>
				</label>

				<label>
					Amount
					<input
						type="number"
						min="1"
						step="1"
						value={form.amount}
						onChange={(event) =>
							setForm((current) => ({ ...current, amount: event.target.value }))
						}
						required
					/>
				</label>

				<label>
					Category
					<input
						type="text"
						value={form.category}
						onChange={(event) =>
							setForm((current) => ({ ...current, category: event.target.value }))
						}
						placeholder="Rent, Groceries, Salary"
						required
					/>
				</label>

				<label>
					Type
					<select
						value={form.type}
						onChange={(event) =>
							setForm((current) => ({ ...current, type: event.target.value }))
						}
					>
						<option value="income">Income</option>
						<option value="expense">Expense</option>
					</select>
				</label>

				<div className="form-actions">
					<button className="btn primary" type="submit">
						{isEditing ? "Update" : "Add"}
					</button>
					{isEditing ? (
						<button
							className="btn ghost"
							type="button"
							onClick={() => {
								onCancelEdit();
								setForm(emptyState);
							}}
						>
							Cancel
						</button>
					) : null}
				</div>
			</form>
		</section>
	);
}
