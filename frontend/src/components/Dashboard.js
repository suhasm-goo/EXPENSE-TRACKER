import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import GlobalStyles from '../styles/GlobalStyles';

const STAT_CONFIGS = [
	{ key: 'today',       label: "Today",        icon: 'fa-calendar-day',  color: '#6C63FF', delay: '0s'    },
	{ key: 'yesterday',   label: "Yesterday",    icon: 'fa-history',       color: '#4FC3F7', delay: '0.05s' },
	{ key: 'week',        label: "This Week",    icon: 'fa-chart-line',    color: '#4CAF7D', delay: '0.1s'  },
	{ key: 'month',       label: "This Month",   icon: 'fa-calendar-alt', color: '#FFB300', delay: '0.15s' },
	{ key: 'year',        label: "This Year",    icon: 'fa-calendar',      color: '#F06292', delay: '0.2s'  },
	{ key: 'grand',       label: "Grand Total",  icon: 'fa-wallet',        color: '#AB47BC', delay: '0.25s' },
];

const ACTION_CONFIGS = [
	{ path: '/add_expense',    icon: 'fa-plus-circle', label: 'Add Expense',    sub: 'Record a new entry',   color: '#6C63FF' },
	{ path: '/manage_expense', icon: 'fa-tasks',       label: 'Manage Expenses',sub: 'Edit or delete records', color: '#4FC3F7' },
	{ path: '/expense_report', icon: 'fa-receipt',     label: 'Expense Report', sub: 'Analyze date ranges',  color: '#4CAF7D' },
];

const Dashboard = () => {
	const navigate = useNavigate();
	const userName = localStorage.getItem('userName');
	const userId   = localStorage.getItem('userId');

	const [totals, setTotals] = useState({ today: 0, yesterday: 0, week: 0, month: 0, year: 0, grand: 0 });
	const [hoveredStat, setHoveredStat]     = useState(null);
	const [hoveredAction, setHoveredAction] = useState(null);

	useEffect(() => {
		if (!userId) { navigate('/login'); return; }
		fetchExpenses(userId);
	}, []);

	const fetchExpenses = async (uid) => {
		try {
			const res  = await fetch(`http://127.0.0.1:8000/api/manage_expense/${uid}`);
			const data = await res.json();
			calculateTotals(data);
		} catch (err) {
			console.error('Error fetching expenses', err);
		}
	};

	const calculateTotals = (data) => {
		const today     = new Date();
		const yesterday = new Date(); yesterday.setDate(today.getDate() - 1);
		const last7     = new Date(); last7.setDate(today.getDate() - 7);
		const last30    = new Date(); last30.setDate(today.getDate() - 29);
		const curYear   = today.getFullYear();
		const curMonth  = today.getMonth();

		let todaySum = 0, yestSum = 0, weekSum = 0, monthSum = 0, yearSum = 0, grandSum = 0;

		data.forEach(item => {
			const d = new Date(item.ExpenseDate);
			d.setHours(0, 0, 0, 0);
			const amt = parseFloat(item.ExpenseCost) || 0;
			if (d.toDateString() === today.toDateString())     todaySum += amt;
			if (d.toDateString() === yesterday.toDateString()) yestSum  += amt;
			if (d >= last30 && d.getFullYear() === curYear && d.getMonth() === curMonth) weekSum += amt;
			if (d >= last7  && d <= today)                     monthSum += amt;
			if (d.getFullYear() === curYear)                   yearSum  += amt;
			grandSum += amt;
		});

		setTotals({ today: todaySum, yesterday: yestSum, week: weekSum, month: monthSum, year: yearSum, grand: grandSum });
	};

	const statValues = { today: totals.today, yesterday: totals.yesterday, week: totals.week, month: totals.month, year: totals.year, grand: totals.grand };

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				padding: '2rem 2.5rem',
				animation: 'fadeIn 0.45s ease both',
			}}>
				{/* ── Header ── */}
				<div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
					<div>
						<h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '4px' }}>
							Welcome back, <span style={{ color: '#6C63FF' }}>{userName}</span> 👋
						</h2>
						<p style={{ color: '#B0B0C3', fontSize: '0.9rem' }}>Here's your expense overview for today</p>
					</div>
					<div style={{
						display: 'inline-flex', alignItems: 'center', gap: '6px',
						background: 'rgba(76,175,125,0.12)', color: '#4CAF7D',
						border: '1px solid rgba(76,175,125,0.25)', borderRadius: '20px',
						padding: '7px 16px', fontSize: '0.8rem', fontWeight: 600,
					}}>
						<i className="fas fa-circle" style={{ fontSize: '0.5rem' }} /> Dashboard Active
					</div>
				</div>

				{/* ── Stats grid ── */}
				<div style={{
					display: 'grid',
					gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
					gap: '1.25rem', marginBottom: '2.5rem',
				}}>
					{STAT_CONFIGS.map(({ key, label, icon, color, delay }) => (
						<div
							key={key}
							onMouseEnter={() => setHoveredStat(key)}
							onMouseLeave={() => setHoveredStat(null)}
							style={{
								background: '#1E1E2F',
								border: `1px solid ${hoveredStat === key ? color : '#2F2F45'}`,
								borderRadius: '16px', padding: '1.4rem 1.25rem',
								display: 'flex', flexDirection: 'column', gap: '0.65rem',
								transition: 'all 0.3s ease',
								transform: hoveredStat === key ? 'translateY(-4px)' : 'none',
								boxShadow: hoveredStat === key ? `0 8px 28px rgba(0,0,0,0.5)` : '0 4px 12px rgba(0,0,0,0.3)',
								cursor: 'default',
								animationDelay: delay,
								animation: `fadeIn 0.5s ease ${delay} both`,
							}}
						>
							<div style={{
								width: '38px', height: '38px', borderRadius: '10px',
								background: `${color}20`,
								display: 'flex', alignItems: 'center', justifyContent: 'center',
								fontSize: '0.95rem', color,
							}}>
								<i className={`fas ${icon}`} />
							</div>
							<div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#B0B0C3', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
							<div style={{ fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1 }}>
								₹{statValues[key].toFixed(2)}
							</div>
						</div>
					))}
				</div>

				{/* ── Quick actions ── */}
				<div style={{ marginBottom: '2rem' }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
						<h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#FFFFFF' }}>Quick Actions</h3>
						<div style={{ flex: 1, height: '1px', background: '#2F2F45' }} />
					</div>

					<div style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
						gap: '1.25rem',
					}}>
						{ACTION_CONFIGS.map(({ path, icon, label, sub, color }) => (
							<button
								key={path}
								onClick={() => navigate(path)}
								onMouseEnter={() => setHoveredAction(path)}
								onMouseLeave={() => setHoveredAction(null)}
								style={{
									background: hoveredAction === path ? `${color}0d` : '#1E1E2F',
									border: `1px solid ${hoveredAction === path ? color : '#2F2F45'}`,
									borderRadius: '16px', padding: '1.6rem 1.4rem',
									display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.75rem',
									cursor: 'pointer', textAlign: 'left',
									transition: 'all 0.3s ease',
									transform: hoveredAction === path ? 'translateY(-4px)' : 'none',
									boxShadow: hoveredAction === path ? `0 8px 24px rgba(0,0,0,0.5)` : 'none',
									fontFamily: 'inherit',
								}}
							>
								<div style={{
									width: '44px', height: '44px', borderRadius: '12px',
									background: `${color}20`,
									display: 'flex', alignItems: 'center', justifyContent: 'center',
									fontSize: '1.1rem', color,
								}}>
									<i className={`fas ${icon}`} />
								</div>
								<div>
									<div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '3px' }}>{label}</div>
									<div style={{ fontSize: '0.8rem', color: '#B0B0C3' }}>{sub}</div>
								</div>
							</button>
						))}
					</div>
				</div>
			</div>
			<ToastContainer theme="dark" position="top-right" />
		</>
	);
};

export default Dashboard;
