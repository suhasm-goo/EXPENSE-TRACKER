import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import GlobalStyles from '../styles/GlobalStyles';

const baseInput = {
	width: '100%',
	padding: '0.8rem 1rem 0.8rem 2.8rem',
	background: '#2A2A3D',
	border: '1px solid #2F2F45',
	borderRadius: '10px',
	color: '#FFFFFF',
	fontSize: '0.9rem',
	fontFamily: 'inherit',
	outline: 'none',
	transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
	appearance: 'none',
	WebkitAppearance: 'none',
};

function AddExpense() {
	const navigate  = useNavigate();
	const userId    = localStorage.getItem('userId');
	const today     = new Date();

	const [formData, setFormData] = useState({ ExpenseDate: '', ExpenseItem: '', ExpenseCost: '' });
	const [loading, setLoading]   = useState(false);
	const [focused, setFocused]   = useState(null);

	useEffect(() => { if (!userId) navigate('/login'); }, []);

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		const todayStr = today.getFullYear()
			+ '-' + String(today.getMonth() + 1).padStart(2, '0')
			+ '-' + String(today.getDate()).padStart(2, '0');
		if (formData.ExpenseDate > todayStr) {
			toast.error('Expense date cannot be in the future');
			return;
		}
		setLoading(true);
		try {
			const res  = await fetch('http://127.0.0.1:8000/api/add_expense', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...formData, UserId: userId, Today: today }),
			});
			const data = await res.json();
			if (res.status === 201) {
				toast.success(data.message);
				setTimeout(() => navigate('/dashboard'), 1800);
			} else {
				toast.error(data.message);
			}
		} catch {
			toast.error('Something went wrong. Try again');
		} finally {
			setLoading(false);
		}
	};

	const inp = (field) => ({
		...baseInput,
		borderColor: focused === field ? '#6C63FF' : '#2F2F45',
		boxShadow:   focused === field ? '0 0 0 3px rgba(108,99,255,0.2)' : 'none',
		colorScheme: 'dark',
	});

	const fields = [
		{ name: 'ExpenseDate', type: 'date',   icon: 'fa-calendar', label: 'Expense Date',   placeholder: '' },
		{ name: 'ExpenseItem', type: 'text',   icon: 'fa-list',     label: 'Expense Item',   placeholder: 'e.g. Lunch, Transport…' },
		{ name: 'ExpenseCost', type: 'number', icon: 'fa-rupee-sign', label: 'Amount (₹)',   placeholder: '0.00' },
	];

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				padding: '2rem 1rem',
			}}>
				{/* BG glow */}
				<div style={{ position: 'fixed', top: '-20%', left: '20%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

				<div style={{
					position: 'relative', zIndex: 1,
					background: '#1E1E2F',
					border: '1px solid #2F2F45',
					borderRadius: '20px',
					padding: '2.5rem 2rem',
					width: '100%', maxWidth: '480px',
					boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					animation: 'fadeIn 0.45s ease both',
				}}>
					{/* Header */}
					<div style={{ marginBottom: '2rem' }}>
						<div style={{
							width: '52px', height: '52px', borderRadius: '12px',
							background: 'rgba(108,99,255,0.15)',
							display: 'flex', alignItems: 'center', justifyContent: 'center',
							marginBottom: '1.25rem',
						}}>
							<i className="fas fa-plus-circle" style={{ fontSize: '1.3rem', color: '#6C63FF' }} />
						</div>
						<h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>Add Expense</h1>
						<p style={{ color: '#B0B0C3', fontSize: '0.875rem' }}>Track a new expense entry</p>
					</div>

					<form onSubmit={handleSubmit}>
						{fields.map(({ name, type, icon, label, placeholder }) => (
							<div key={name} style={{ marginBottom: '1.25rem' }}>
								<label style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3',
									marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em',
								}}>
									<i className={`fas ${icon}`} style={{ color: '#6C63FF', fontSize: '0.75rem' }} />
									{label}
								</label>
								<div style={{ position: 'relative' }}>
									<i className={`fas ${icon}`} style={{
										position: 'absolute', left: '14px', top: '50%',
										transform: 'translateY(-50%)', color: '#B0B0C3',
										fontSize: '0.875rem', pointerEvents: 'none',
									}} />
									<input
										type={type}
										name={name}
										value={formData[name]}
										onChange={handleChange}
										onFocus={() => setFocused(name)}
										onBlur={() => setFocused(null)}
										required
										placeholder={placeholder}
										min={type === 'number' ? '0' : undefined}
										step={type === 'number' ? '0.01' : undefined}
										style={inp(name)}
									/>
								</div>
							</div>
						))}

						{/* Summary preview */}
						{formData.ExpenseItem && formData.ExpenseCost && (
							<div style={{
								background: 'rgba(108,99,255,0.08)',
								border: '1px solid rgba(108,99,255,0.2)',
								borderRadius: '10px', padding: '0.875rem 1rem',
								marginBottom: '1.25rem',
								display: 'flex', alignItems: 'center', justifyContent: 'space-between',
								animation: 'fadeIn 0.3s ease',
							}}>
								<span style={{ color: '#B0B0C3', fontSize: '0.85rem' }}>
									<i className="fas fa-info-circle" style={{ color: '#6C63FF', marginRight: '7px' }} />
									{formData.ExpenseItem}
								</span>
								<span style={{ color: '#6C63FF', fontWeight: 700, fontSize: '0.95rem' }}>
									₹{parseFloat(formData.ExpenseCost || 0).toFixed(2)}
								</span>
							</div>
						)}

						<button
							type="submit"
							disabled={loading}
							style={{
								width: '100%', padding: '0.875rem', borderRadius: '10px',
								background: loading ? '#4a44b3' : '#6C63FF',
								color: '#fff', border: 'none', fontWeight: 700,
								fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer',
								display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
								boxShadow: '0 4px 14px rgba(108,99,255,0.35)',
								transition: 'all 0.3s ease', fontFamily: 'inherit', marginTop: '0.5rem',
							}}
							onMouseEnter={e => { if (!loading) { e.currentTarget.style.background = '#857dff'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
							onMouseLeave={e => { e.currentTarget.style.background = loading ? '#4a44b3' : '#6C63FF'; e.currentTarget.style.transform = 'none'; }}
						>
							{loading
								? <><i className="fas fa-circle-notch fa-spin" /> Saving…</>
								: <><i className="fas fa-plus" /> Add Expense</>
							}
						</button>
					</form>

					<button
						onClick={() => navigate('/dashboard')}
						style={{
							marginTop: '1rem', width: '100%', padding: '0.75rem',
							borderRadius: '10px', background: 'transparent',
							border: '1px solid #2F2F45', color: '#B0B0C3',
							fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
							display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
							transition: 'all 0.3s ease', fontFamily: 'inherit',
						}}
						onMouseEnter={e => { e.currentTarget.style.borderColor = '#6C63FF'; e.currentTarget.style.color = '#fff'; }}
						onMouseLeave={e => { e.currentTarget.style.borderColor = '#2F2F45'; e.currentTarget.style.color = '#B0B0C3'; }}
					>
						<i className="fas fa-arrow-left" /> Back to Dashboard
					</button>
				</div>
			</div>
			<ToastContainer theme="dark" position="top-right" />
		</>
	);
}

export default AddExpense;
