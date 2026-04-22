import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import GlobalStyles from '../styles/GlobalStyles';

const baseInput = {
	width: '100%',
	padding: '0.75rem 1rem 0.75rem 2.6rem',
	background: '#2A2A3D',
	border: '1px solid #2F2F45',
	borderRadius: '8px',
	color: '#FFFFFF',
	fontSize: '0.875rem',
	fontFamily: 'inherit',
	outline: 'none',
	transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
	colorScheme: 'dark',
};

const ManageExpense = () => {
	const navigate = useNavigate();
	const userId   = localStorage.getItem('userId');

	const [expenses, setExpenses]       = useState([]);
	const [editExpense, setEditExpense] = useState(null);
	const [loading, setLoading]         = useState(true);
	const [saving, setSaving]           = useState(false);
	const [focused, setFocused]         = useState(null);
	const [hoveredRow, setHoveredRow]   = useState(null);

	useEffect(() => {
		if (!userId) { navigate('/login'); return; }
		fetchExpenses(userId);
	}, []);

	const fetchExpenses = async (uid) => {
		setLoading(true);
		try {
			const res  = await fetch(`http://127.0.0.1:8000/api/manage_expense/${uid}`);
			const data = await res.json();
			setExpenses(data);
		} catch (err) {
			console.error('Error fetching expenses', err);
		} finally {
			setLoading(false);
		}
	};

	const handleChange   = (e) => setEditExpense({ ...editExpense, [e.target.name]: e.target.value });
	const handleEdit     = (exp) => setEditExpense(exp);
	const handleCancelEdit = () => setEditExpense(null);

	const handleUpdate = async () => {
		setSaving(true);
		try {
			const res = await fetch(`http://127.0.0.1:8000/api/update_expense/${editExpense.id}/`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(editExpense),
			});
			if (res.status === 200) {
				toast.success('Expense updated successfully');
				setEditExpense(null);
				fetchExpenses(userId);
			} else {
				toast.error('Failed to update expense');
			}
		} catch {
			toast.error('Something went wrong');
		} finally {
			setSaving(false);
		}
	};

	const handleDelete = async (expenseId) => {
		if (!window.confirm('Are you sure you want to delete this expense?')) return;
		try {
			const res = await fetch(`http://127.0.0.1:8000/api/delete_expense/${expenseId}/`, { method: 'DELETE' });
			if (res.status === 200) {
				toast.success('Expense deleted successfully');
				fetchExpenses(userId);
			} else {
				toast.error('Failed to delete expense');
			}
		} catch {
			toast.error('Something went wrong');
		}
	};

	const inp = (field) => ({
		...baseInput,
		borderColor: focused === field ? '#6C63FF' : '#2F2F45',
		boxShadow:   focused === field ? '0 0 0 3px rgba(108,99,255,0.2)' : 'none',
	});

	const editFields = [
		{ name: 'ExpenseDate', type: 'date',   icon: 'fa-calendar', label: 'Expense Date' },
		{ name: 'ExpenseItem', type: 'text',   icon: 'fa-list',     label: 'Expense Item' },
		{ name: 'ExpenseCost', type: 'number', icon: 'fa-rupee-sign', label: 'Amount (₹)'  },
	];

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				padding: '2rem 2.5rem',
				animation: 'fadeIn 0.45s ease both',
			}}>
				{/* Header */}
				<div style={{ marginBottom: '2rem' }}>
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
						<div>
							<h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
								<div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(108,99,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<i className="fas fa-tasks" style={{ color: '#6C63FF', fontSize: '0.95rem' }} />
								</div>
								Manage Expenses
							</h1>
							<p style={{ color: '#B0B0C3', fontSize: '0.875rem', marginLeft: '46px' }}>View, edit or delete your recorded expenses</p>
						</div>
						<div style={{ display: 'flex', gap: '0.75rem' }}>
							<button
								onClick={() => navigate('/add_expense')}
								style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									padding: '0.65rem 1.25rem', borderRadius: '10px',
									background: '#6C63FF', color: '#fff', border: 'none',
									fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
									fontFamily: 'inherit', transition: 'all 0.3s ease',
								}}
								onMouseEnter={e => { e.currentTarget.style.background = '#857dff'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
								onMouseLeave={e => { e.currentTarget.style.background = '#6C63FF'; e.currentTarget.style.transform = 'none'; }}
							>
								<i className="fas fa-plus" /> Add New
							</button>
							<button
								onClick={() => navigate('/dashboard')}
								style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									padding: '0.65rem 1.25rem', borderRadius: '10px',
									background: 'transparent', color: '#B0B0C3',
									border: '1px solid #2F2F45',
									fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
									fontFamily: 'inherit', transition: 'all 0.3s ease',
								}}
								onMouseEnter={e => { e.currentTarget.style.borderColor = '#6C63FF'; e.currentTarget.style.color = '#fff'; }}
								onMouseLeave={e => { e.currentTarget.style.borderColor = '#2F2F45'; e.currentTarget.style.color = '#B0B0C3'; }}
							>
								<i className="fas fa-arrow-left" /> Dashboard
							</button>
						</div>
					</div>
				</div>

				{/* Summary badge */}
				{!loading && expenses.length > 0 && (
					<div style={{
						display: 'inline-flex', alignItems: 'center', gap: '8px',
						background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
						borderRadius: '8px', padding: '6px 14px', fontSize: '0.8rem',
						color: '#B0B0C3', marginBottom: '1.25rem',
					}}>
						<i className="fas fa-layer-group" style={{ color: '#6C63FF' }} />
						<span><strong style={{ color: '#fff' }}>{expenses.length}</strong> expense{expenses.length !== 1 ? 's' : ''} recorded</span>
						<span style={{ color: '#2F2F45' }}>|</span>
						<span>Total: <strong style={{ color: '#6C63FF' }}>₹{expenses.reduce((s, e) => s + parseFloat(e.ExpenseCost || 0), 0).toFixed(2)}</strong></span>
					</div>
				)}

				{/* Table */}
				<div style={{
					background: '#1E1E2F', border: '1px solid #2F2F45',
					borderRadius: '16px', overflow: 'hidden',
					boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
				}}>
					{loading ? (
						<div style={{ padding: '4rem', textAlign: 'center', color: '#B0B0C3' }}>
							<i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2rem', color: '#6C63FF', display: 'block', marginBottom: '1rem' }} />
							Loading expenses…
						</div>
					) : expenses.length === 0 ? (
						<div style={{ padding: '4rem', textAlign: 'center', color: '#B0B0C3' }}>
							<i className="fas fa-inbox" style={{ fontSize: '2.5rem', color: '#2F2F45', display: 'block', marginBottom: '1rem' }} />
							<p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>No expenses found</p>
							<button
								onClick={() => navigate('/add_expense')}
								style={{
									padding: '0.65rem 1.5rem', borderRadius: '10px',
									background: '#6C63FF', color: '#fff', border: 'none',
									fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
									display: 'inline-flex', alignItems: 'center', gap: '7px',
								}}
							>
								<i className="fas fa-plus" /> Add your first expense
							</button>
						</div>
					) : (
						<div style={{ overflowX: 'auto' }}>
							<table style={{ width: '100%', borderCollapse: 'collapse' }}>
								<thead>
									<tr style={{ background: 'rgba(108,99,255,0.08)', borderBottom: '2px solid #2F2F45' }}>
										{['#', 'Date', 'Item', 'Cost (₹)', 'Actions'].map(h => (
											<th key={h} style={{
												padding: '0.9rem 1.2rem', textAlign: 'left',
												fontSize: '0.72rem', fontWeight: 700, color: '#6C63FF',
												textTransform: 'uppercase', letterSpacing: '0.07em',
											}}>{h}</th>
										))}
									</tr>
								</thead>
								<tbody>
									{expenses.map((exp, idx) => (
										<tr
											key={exp.id}
											onMouseEnter={() => setHoveredRow(exp.id)}
											onMouseLeave={() => setHoveredRow(null)}
											style={{
												borderTop: '1px solid #2F2F45',
												background: hoveredRow === exp.id
													? 'rgba(108,99,255,0.05)'
													: idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
												transition: 'background 0.2s ease',
											}}
										>
											<td style={{ padding: '0.85rem 1.2rem', fontSize: '0.8rem', color: '#B0B0C3', fontWeight: 600 }}>{idx + 1}</td>
											<td style={{ padding: '0.85rem 1.2rem', fontSize: '0.875rem', color: '#B0B0C3' }}>
												<div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
													<i className="fas fa-calendar-alt" style={{ color: '#6C63FF', fontSize: '0.75rem' }} />
													{exp.ExpenseDate}
												</div>
											</td>
											<td style={{ padding: '0.85rem 1.2rem', fontSize: '0.875rem', color: '#FFFFFF', fontWeight: 500 }}>{exp.ExpenseItem}</td>
											<td style={{ padding: '0.85rem 1.2rem', fontSize: '0.875rem', color: '#4CAF7D', fontWeight: 700 }}>₹{parseFloat(exp.ExpenseCost).toFixed(2)}</td>
											<td style={{ padding: '0.85rem 1.2rem' }}>
												<div style={{ display: 'flex', gap: '0.5rem' }}>
													<button
														onClick={() => handleEdit(exp)}
														style={{
															display: 'flex', alignItems: 'center', gap: '5px',
															padding: '0.4rem 0.9rem', borderRadius: '7px',
															background: 'rgba(79,195,247,0.12)', color: '#4FC3F7',
															border: '1px solid rgba(79,195,247,0.25)',
															fontSize: '0.78rem', fontWeight: 600,
															cursor: 'pointer', fontFamily: 'inherit',
															transition: 'all 0.2s ease',
														}}
														onMouseEnter={e => { e.currentTarget.style.background = '#4FC3F7'; e.currentTarget.style.color = '#111'; }}
														onMouseLeave={e => { e.currentTarget.style.background = 'rgba(79,195,247,0.12)'; e.currentTarget.style.color = '#4FC3F7'; }}
													>
														<i className="fas fa-edit" /> Edit
													</button>
													<button
														onClick={() => handleDelete(exp.id)}
														style={{
															display: 'flex', alignItems: 'center', gap: '5px',
															padding: '0.4rem 0.9rem', borderRadius: '7px',
															background: 'rgba(255,92,92,0.12)', color: '#FF5C5C',
															border: '1px solid rgba(255,92,92,0.25)',
															fontSize: '0.78rem', fontWeight: 600,
															cursor: 'pointer', fontFamily: 'inherit',
															transition: 'all 0.2s ease',
														}}
														onMouseEnter={e => { e.currentTarget.style.background = '#FF5C5C'; e.currentTarget.style.color = '#fff'; }}
														onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,92,92,0.12)'; e.currentTarget.style.color = '#FF5C5C'; }}
													>
														<i className="fas fa-trash-alt" /> Delete
													</button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</div>

			{/* ── Edit Modal ── */}
			{editExpense && (
				<div
					onClick={(e) => { if (e.target === e.currentTarget) handleCancelEdit(); }}
					style={{
						position: 'fixed', inset: 0, zIndex: 200,
						background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)',
						display: 'flex', alignItems: 'center', justifyContent: 'center',
						padding: '1rem', animation: 'fadeIn 0.2s ease both',
					}}
				>
					<div style={{
						background: '#1E1E2F', border: '1px solid #2F2F45',
						borderRadius: '20px', padding: '2rem',
						width: '100%', maxWidth: '460px',
						boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
						animation: 'fadeIn 0.25s ease both',
					}}>
						{/* Modal header */}
						<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
							<h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
								<i className="fas fa-pen" style={{ color: '#6C63FF' }} /> Edit Expense
							</h2>
							<button
								onClick={handleCancelEdit}
								style={{
									background: '#2A2A3D', border: '1px solid #2F2F45',
									borderRadius: '8px', color: '#B0B0C3',
									width: '32px', height: '32px',
									display: 'flex', alignItems: 'center', justifyContent: 'center',
									cursor: 'pointer', fontSize: '1rem', transition: 'all 0.2s ease',
								}}
								onMouseEnter={e => { e.currentTarget.style.background = '#FF5C5C'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#FF5C5C'; }}
								onMouseLeave={e => { e.currentTarget.style.background = '#2A2A3D'; e.currentTarget.style.color = '#B0B0C3'; e.currentTarget.style.borderColor = '#2F2F45'; }}
							>
								<i className="fas fa-times" />
							</button>
						</div>

						{/* Fields */}
						{editFields.map(({ name, type, icon, label }) => (
							<div key={name} style={{ marginBottom: '1.2rem' }}>
								<label style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3',
									marginBottom: '0.45rem', textTransform: 'uppercase', letterSpacing: '0.04em',
								}}>
									<i className={`fas ${icon}`} style={{ color: '#6C63FF', fontSize: '0.72rem' }} /> {label}
								</label>
								<div style={{ position: 'relative' }}>
									<i className={`fas ${icon}`} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0C3', fontSize: '0.8rem', pointerEvents: 'none' }} />
									<input
										type={type}
										name={name}
										value={editExpense[name] || ''}
										onChange={handleChange}
										onFocus={() => setFocused(name)}
										onBlur={() => setFocused(null)}
										required
										style={inp(name)}
									/>
								</div>
							</div>
						))}

						{/* Modal footer */}
						<div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.75rem' }}>
							<button
								onClick={handleCancelEdit}
								style={{
									padding: '0.7rem 1.25rem', borderRadius: '10px',
									background: 'transparent', border: '1px solid #2F2F45',
									color: '#B0B0C3', fontWeight: 600, fontSize: '0.875rem',
									cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s ease',
									display: 'flex', alignItems: 'center', gap: '6px',
								}}
								onMouseEnter={e => { e.currentTarget.style.borderColor = '#6C63FF'; e.currentTarget.style.color = '#fff'; }}
								onMouseLeave={e => { e.currentTarget.style.borderColor = '#2F2F45'; e.currentTarget.style.color = '#B0B0C3'; }}
							>
								<i className="fas fa-times" /> Cancel
							</button>
							<button
								onClick={handleUpdate}
								disabled={saving}
								style={{
									padding: '0.7rem 1.5rem', borderRadius: '10px',
									background: saving ? '#4a44b3' : '#6C63FF',
									color: '#fff', border: 'none', fontWeight: 700, fontSize: '0.875rem',
									cursor: saving ? 'not-allowed' : 'pointer',
									fontFamily: 'inherit', transition: 'all 0.2s ease',
									display: 'flex', alignItems: 'center', gap: '6px',
									boxShadow: '0 4px 14px rgba(108,99,255,0.3)',
								}}
								onMouseEnter={e => { if (!saving) { e.currentTarget.style.background = '#857dff'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
								onMouseLeave={e => { e.currentTarget.style.background = saving ? '#4a44b3' : '#6C63FF'; e.currentTarget.style.transform = 'none'; }}
							>
								{saving
									? <><i className="fas fa-circle-notch fa-spin" /> Saving…</>
									: <><i className="fas fa-save" /> Save Changes</>
								}
							</button>
						</div>
					</div>
				</div>
			)}

			<ToastContainer theme="dark" position="top-right" />
		</>
	);
};

export default ManageExpense;
