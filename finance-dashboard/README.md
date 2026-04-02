# Finance Dashboard

A responsive React dashboard for tracking transactions, analyzing spending patterns, and demonstrating role-based UI behavior.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run in development:

```bash
npm run dev -- --host
```

3. Build for production:

```bash
npm run build
```

## Features

### Core Requirements

- Dashboard overview with summary cards:
	- Total Balance
	- Total Income
	- Total Expenses
- Time-based visualization:
	- Balance trend line chart
- Categorical visualization:
	- Spending breakdown pie chart
- Transactions section with:
	- Date, Amount, Category, Type
	- Search, filtering, and sorting
- Simulated role-based UI:
	- Viewer: read-only experience
	- Admin: add, edit, delete transactions
- Insights section:
	- Highest spending category
	- Monthly expense comparison
	- Savings/cashflow observation
- State management for:
	- Transactions
	- Filters
	- Role
	- Editing state

### Optional Enhancements Implemented

- Dark mode toggle
- Data persistence via localStorage
- Mock API integration (simulated async fetch)
- UI animations/transitions
- Export filtered data to CSV and JSON
- Advanced filtering:
	- Month filter
	- Min/Max amount range
	- Grouping preview by category/type/month

## Project Structure

- `src/App.jsx`: App-level state management, persistence, mock API load, theme, export logic
- `src/components/SummaryCards.jsx`: Financial summary cards
- `src/components/Charts.jsx`: Trend and breakdown charts
- `src/components/Insights.jsx`: Calculated insights
- `src/components/AddTransaction.jsx`: Admin add/edit form
- `src/components/TransactionTable.jsx`: Transactions list, filters, grouping, export triggers
- `src/components/RoleSwitcher.jsx`: Viewer/Admin selector
- `src/data.js`: Seed data and mock API function

## Technical Notes

- UI is responsive for desktop and mobile breakpoints.
- Empty states are handled for charts and filtered table results.
- Recharts is used for visualization.
- Styling uses scoped CSS with theme variables for light/dark modes.

## Evaluation Criteria Mapping

- Design and Creativity: Custom visual system, clear hierarchy, intentional color and typography
- Responsiveness: Multi-breakpoint layout and adaptive controls
- Functionality: Dashboard, charts, role behavior, transactions workflow
- User Experience: Fast filters, clear controls, readable data, export options
- Technical Quality: Modular components, predictable state flow, reusable helpers
- State Management Approach: Centralized App state with derived views via useMemo
- Documentation: This README covers setup, architecture, and requirement mapping
- Attention to Detail: Loading state, empty states, persistence, transitions, grouping summary

## Assumptions

- No backend was required, so all data is mock-based.
- Role behavior is UI-only and intentionally lightweight.
