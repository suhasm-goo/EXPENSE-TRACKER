import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const userId = localStorage.getItem('userId');
	const [hovered, setHovered] = useState(false);

	const handleLogout = () => {
		localStorage.removeItem('userId');
		localStorage.removeItem('userName');
		navigate('/login');
	};

	const isActive = (path) => location.pathname === path;

	const linkStyle = (path) => ({
		display: 'flex',
		alignItems: 'center',
		gap: '14px',
		padding: '12px 22px',
		textDecoration: 'none',
		color: isActive(path) ? '#6C63FF' : '#B0B0C3',
		fontSize: '0.875rem',
		fontWeight: 500,
		background: isActive(path) ? 'rgba(108,99,255,0.15)' : 'none',
		borderLeft: `3px solid ${isActive(path) ? '#6C63FF' : 'transparent'}`,
		transition: 'all 0.3s ease',
		whiteSpace: 'nowrap',
		cursor: 'pointer',
	});

	const btnStyle = (danger = false) => ({
		display: 'flex',
		alignItems: 'center',
		gap: '14px',
		padding: '12px 22px',
		color: danger ? '#FF5C5C' : '#B0B0C3',
		fontSize: '0.875rem',
		fontWeight: 500,
		background: 'none',
		border: 'none',
		borderLeft: '3px solid transparent',
		width: '100%',
		cursor: 'pointer',
		transition: 'all 0.3s ease',
		whiteSpace: 'nowrap',
		fontFamily: 'inherit',
	});

	const iconStyle = {
		fontSize: '1rem',
		width: '24px',
		textAlign: 'center',
		flexShrink: 0,
	};

	const textStyle = {
		opacity: hovered ? 1 : 0,
		transition: 'opacity 0.3s ease',
		fontSize: '0.875rem',
	};

	return (
		<aside
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			style={{
				position: 'fixed',
				top: 0,
				left: 0,
				height: '100vh',
				zIndex: 100,
				width: hovered ? '240px' : '72px',
				background: '#1E1E2F',
				borderRight: '1px solid #2F2F45',
				display: 'flex',
				flexDirection: 'column',
				overflow: 'hidden',
				transition: 'width 0.3s ease',
				boxShadow: '4px 0 20px rgba(0,0,0,0.4)',
			}}
		>
			{/* Logo */}
			<Link
				to="/"
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: '12px',
					padding: '14px 18px',
					textDecoration: 'none',
					borderBottom: '1px solid #2F2F45',
					minHeight: '68px',
					flexShrink: 0,
					overflow: 'hidden',
				}}
			>
				<img
					src="/logo.png"
					alt="Expense Tracker Logo"
					style={{
						width: '36px',
						height: '36px',
						objectFit: 'contain',
						flexShrink: 0,
						borderRadius: '8px',
						transition: 'transform 0.3s ease, opacity 0.3s ease',
						transform: hovered ? 'scale(1.08)' : 'scale(1)',
					}}
				/>
				<span style={{
					fontSize: '0.95rem',
					fontWeight: 700,
					color: '#FFFFFF',
					whiteSpace: 'nowrap',
					opacity: hovered ? 1 : 0,
					transition: 'opacity 0.3s ease',
					letterSpacing: '-0.2px',
				}}>
					ExpenseTracker
				</span>
			</Link>

			{/* Nav */}
			<nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto', overflowX: 'hidden' }}>
				<ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
					{userId ? (
						<>
							<li style={{ height: '1px', background: '#2F2F45', margin: '8px 16px' }} />

							{[
								{ to: '/dashboard',       icon: 'fa-tachometer-alt', label: 'Dashboard' },
								{ to: '/add_expense',     icon: 'fa-plus-circle',    label: 'Add Expense' },
								{ to: '/manage_expense',  icon: 'fa-tasks',          label: 'Manage Expenses' },
								{ to: '/expense_report',  icon: 'fa-receipt',        label: 'Expense Report' },
								{ to: '/change_password', icon: 'fa-lock',           label: 'Change Password' },
							].map(({ to, icon, label }) => (
								<li key={to}>
									<Link to={to} style={linkStyle(to)}
										onMouseEnter={e => {
											if (!isActive(to)) {
												e.currentTarget.style.color = '#FFFFFF';
												e.currentTarget.style.background = 'rgba(108,99,255,0.1)';
												e.currentTarget.style.borderLeftColor = '#6C63FF';
											}
										}}
										onMouseLeave={e => {
											if (!isActive(to)) {
												e.currentTarget.style.color = '#B0B0C3';
												e.currentTarget.style.background = 'none';
												e.currentTarget.style.borderLeftColor = 'transparent';
											}
										}}
									>
										<i className={`fas ${icon}`} style={iconStyle} />
										<span style={textStyle}>{label}</span>
									</Link>
								</li>
							))}

							<li style={{ height: '1px', background: '#2F2F45', margin: '8px 16px' }} />

							<li>
								<button
									onClick={handleLogout}
									style={btnStyle(true)}
									onMouseEnter={e => {
										e.currentTarget.style.background = 'rgba(255,92,92,0.1)';
										e.currentTarget.style.borderLeftColor = '#FF5C5C';
									}}
									onMouseLeave={e => {
										e.currentTarget.style.background = 'none';
										e.currentTarget.style.borderLeftColor = 'transparent';
									}}
								>
									<i className="fas fa-sign-out-alt" style={{ ...iconStyle, color: '#FF5C5C' }} />
									<span style={textStyle}>Logout</span>
								</button>
							</li>
						</>
					) : (
						<>
							<li style={{ height: '1px', background: '#2F2F45', margin: '8px 16px' }} />
							{[
								{ to: '/signup', icon: 'fa-user-plus',    label: 'Sign Up' },
								{ to: '/login',  icon: 'fa-sign-in-alt',  label: 'Login' },
							].map(({ to, icon, label }) => (
								<li key={to}>
									<Link to={to} style={linkStyle(to)}
										onMouseEnter={e => {
											if (!isActive(to)) {
												e.currentTarget.style.color = '#FFFFFF';
												e.currentTarget.style.background = 'rgba(108,99,255,0.1)';
												e.currentTarget.style.borderLeftColor = '#6C63FF';
											}
										}}
										onMouseLeave={e => {
											if (!isActive(to)) {
												e.currentTarget.style.color = '#B0B0C3';
												e.currentTarget.style.background = 'none';
												e.currentTarget.style.borderLeftColor = 'transparent';
											}
										}}
									>
										<i className={`fas ${icon}`} style={iconStyle} />
										<span style={textStyle}>{label}</span>
									</Link>
								</li>
							))}
						</>
					)}
				</ul>
			</nav>
		</aside>
	);
};

export default Navbar;
