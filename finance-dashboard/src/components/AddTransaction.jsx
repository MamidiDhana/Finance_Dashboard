import { useState } from "react";

const emptyState = {
	date: "",
	amount: "",
	category: "",
	type: "expense",
};

function toFormState(editingTransaction) {
	if (!editingTransaction) return emptyState;

	return {
		date: editingTransaction.date,
		amount: String(editingTransaction.amount),
		category: editingTransaction.category,
		type: editingTransaction.type,
	};
}

function TransactionForm({ editingTransaction, onSave, onCancelEdit }) {
	const [form, setForm] = useState(() => toFormState(editingTransaction));
	const isEditing = Boolean(editingTransaction);

	const handleSubmit = (event) => {
		event.preventDefault();

		if (!form.date || !form.amount || !form.category.trim()) return;

		onSave({
			date: form.date,
			amount: Number(form.amount),
			category: form.category.trim(),
			type: form.type,
		});

		if (!isEditing) {
			setForm(emptyState);
		}
	};

	return (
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
						onClick={onCancelEdit}
					>
						Cancel
					</button>
				) : null}
			</div>
		</form>
	);
}

export default function AddTransaction({
	role,
	onSave,
	editingTransaction,
	onCancelEdit,
}) {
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

	return (
		<section className="panel">
			<div className="panel-head">
				<h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>
			</div>

			<TransactionForm
				key={editingTransaction?.id ?? "new"}
				editingTransaction={editingTransaction}
				onSave={onSave}
				onCancelEdit={onCancelEdit}
			/>
		</section>
	);
}
