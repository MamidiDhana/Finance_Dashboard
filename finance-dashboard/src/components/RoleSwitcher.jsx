const roles = [
	{ id: "viewer", label: "Viewer" },
	{ id: "admin", label: "Admin" },
];

export default function RoleSwitcher({ role, onRoleChange }) {
	return (
		<div className="role-switcher" aria-label="Role switcher">
			{roles.map((item) => (
				<button
					key={item.id}
					className={item.id === role ? "role-btn active" : "role-btn"}
					onClick={() => onRoleChange(item.id)}
					type="button"
				>
					{item.label}
				</button>
			))}
		</div>
	);
}
