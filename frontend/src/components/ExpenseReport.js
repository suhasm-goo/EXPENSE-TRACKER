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
	fontSize: '0.875rem',
	fontFamily: 'inherit',
	outline: 'none',
	transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
	colorScheme: 'dark',
};

const ExpenseReport = () => {
	const navigate = useNavigate();
	const userId   = localStorage.getItem('userId');

	const [expenses,   setExpenses]   = useState([]);
	const [grandTotal, setGrandTotal] = useState(0);
	const [fromDate,   setFromDate]   = useState('');
	const [toDate,     setToDate]     = useState('');
	const [searching,  setSearching]  = useState(false);
	const [searched,   setSearched]   = useState(false);
	const [focused,    setFocused]    = useState(null);
	const [hoveredRow, setHoveredRow] = useState(null);

	useEffect(() => { if (!userId) navigate('/login'); }, []);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (fromDate > toDate) {
			toast.error('"From" date cannot be after "To" date');
			return;
		}
		setSearching(true);
		try {
			const res  = await fetch(
				`http://127.0.0.1:8000/api/search_expense/${userId}/?from=${fromDate}&to=${toDate}`
			);
			const data = await res.json();
			setExpenses(data.expenses);
			setGrandTotal(data.total);
			setSearched(true);
			if (!data.expenses || data.expenses.length === 0) {
				toast.info('No expenses found for this date range');
			}
		} catch {
			toast.error('Something went wrong. Try again');
		} finally {
			setSearching(false);
		}
	};

	const inp = (field) => ({
		...baseInput,
		borderColor: focused === field ? '#6C63FF' : '#2F2F45',
		boxShadow:   focused === field ? '0 0 0 3px rgba(108,99,255,0.2)' : 'none',
	});

	const formatDate = (str) => {
		if (!str) return '';
		const d = new Date(str);
		return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
	};

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				padding: '2rem 2.5rem',
				animation: 'fadeIn 0.45s ease both',
			}}>

				{/* ── Page header ── */}
				<div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
					<div>
						<h1 style={{
							fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF',
							marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px',
						}}>
							<div style={{
								width: '36px', height: '36px', borderRadius: '10px',
								background: 'rgba(108,99,255,0.15)',
								display: 'flex', alignItems: 'center', justifyContent: 'center',
							}}>
								<i className="fas fa-receipt" style={{ color: '#6C63FF', fontSize: '0.95rem' }} />
							</div>
							Expense Report
						</h1>
						<p style={{ color: '#B0B0C3', fontSize: '0.875rem', marginLeft: '46px' }}>
							Search and analyze your expenses between two dates
						</p>
					</div>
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

				{/* ── Search Form card ── */}
				<div style={{
					background: '#1E1E2F', border: '1px solid #2F2F45',
					borderRadius: '16px', padding: '1.75rem',
					marginBottom: '1.75rem',
					boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
				}}>
					<p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6C63FF', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '1.25rem' }}>
						<i className="fas fa-search" style={{ marginRight: '7px' }} /> Filter by Date Range
					</p>

					<form onSubmit={handleSubmit}>
						<div style={{
							display: 'grid',
							gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
							gap: '1.25rem',
							alignItems: 'flex-end',
						}}>
							{/* From Date */}
							<div>
								<label style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3',
									marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em',
								}}>
									<i className="fas fa-calendar-alt" style={{ color: '#6C63FF', fontSize: '0.72rem' }} />
									From Date
								</label>
								<div style={{ position: 'relative' }}>
									<i className="fas fa-calendar-alt" style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0C3', fontSize: '0.8rem', pointerEvents: 'none' }} />
									<input
										type="date"
										value={fromDate}
										onChange={e => setFromDate(e.target.value)}
										onFocus={() => setFocused('from')}
										onBlur={() => setFocused(null)}
										required
										style={inp('from')}
									/>
								</div>
							</div>

							{/* To Date */}
							<div>
								<label style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3',
									marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em',
								}}>
									<i className="fas fa-calendar-check" style={{ color: '#6C63FF', fontSize: '0.72rem' }} />
									To Date
								</label>
								<div style={{ position: 'relative' }}>
									<i className="fas fa-calendar-check" style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0C3', fontSize: '0.8rem', pointerEvents: 'none' }} />
									<input
										type="date"
										value={toDate}
										onChange={e => setToDate(e.target.value)}
										onFocus={() => setFocused('to')}
										onBlur={() => setFocused(null)}
										required
										style={inp('to')}
									/>
								</div>
							</div>

							{/* Submit */}
							<div>
								<button
									type="submit"
									disabled={searching}
									style={{
										width: '100%', padding: '0.8rem 1rem',
										borderRadius: '10px',
										background: searching ? '#4a44b3' : '#6C63FF',
										color: '#fff', border: 'none', fontWeight: 700,
										fontSize: '0.9rem', cursor: searching ? 'not-allowed' : 'pointer',
										display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
										boxShadow: '0 4px 14px rgba(108,99,255,0.3)',
										transition: 'all 0.3s ease', fontFamily: 'inherit',
									}}
									onMouseEnter={e => { if (!searching) { e.currentTarget.style.background = '#857dff'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
									onMouseLeave={e => { e.currentTarget.style.background = searching ? '#4a44b3' : '#6C63FF'; e.currentTarget.style.transform = 'none'; }}
								>
									{searching
										? <><i className="fas fa-circle-notch fa-spin" /> Searching…</>
										: <><i className="fas fa-search" /> Find Expenses</>
									}
								</button>
							</div>
						</div>
					</form>
				</div>

				{/* ── Results ── */}
				{searched && (
					<div style={{ animation: 'fadeIn 0.4s ease both' }}>
						{expenses && expenses.length > 0 ? (
							<>
								{/* Result summary badge */}
								<div style={{
									display: 'flex', alignItems: 'center', justifyContent: 'space-between',
									flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem',
								}}>
									<div style={{
										display: 'inline-flex', alignItems: 'center', gap: '8px',
										background: 'rgba(76,175,125,0.1)', border: '1px solid rgba(76,175,125,0.2)',
										borderRadius: '8px', padding: '6px 14px', fontSize: '0.8rem', color: '#B0B0C3',
									}}>
										<i className="fas fa-check-circle" style={{ color: '#4CAF7D' }} />
										<span><strong style={{ color: '#fff' }}>{expenses.length}</strong> record{expenses.length !== 1 ? 's' : ''} found</span>
										<span style={{ color: '#2F2F45' }}>|</span>
										<span>{formatDate(fromDate)} → {formatDate(toDate)}</span>
									</div>
									<div style={{
										display: 'inline-flex', alignItems: 'center', gap: '8px',
										background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
										borderRadius: '8px', padding: '6px 16px', fontSize: '0.9rem',
										fontWeight: 700, color: '#6C63FF',
									}}>
										<i className="fas fa-wallet" /> Total: ₹{parseFloat(grandTotal).toFixed(2)}
									</div>
								</div>

								{/* Table */}
								<div style={{
									background: '#1E1E2F', border: '1px solid #2F2F45',
									borderRadius: '16px', overflow: 'hidden',
									boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
								}}>
									<div style={{ overflowX: 'auto' }}>
										<table style={{ width: '100%', borderCollapse: 'collapse' }}>
											<thead>
												<tr style={{ background: 'rgba(108,99,255,0.08)', borderBottom: '2px solid #2F2F45' }}>
													{['#', 'Date', 'Item', 'Cost (₹)'].map(h => (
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
																<i className="fas fa-calendar-alt" style={{ color: '#6C63FF', fontSize: '0.72rem' }} />
																{exp.ExpenseDate}
															</div>
														</td>
														<td style={{ padding: '0.85rem 1.2rem', fontSize: '0.875rem', color: '#FFFFFF', fontWeight: 500 }}>{exp.ExpenseItem}</td>
														<td style={{ padding: '0.85rem 1.2rem', fontSize: '0.875rem', color: '#4CAF7D', fontWeight: 700 }}>
															₹{parseFloat(exp.ExpenseCost).toFixed(2)}
														</td>
													</tr>
												))}
											</tbody>
											<tfoot>
												<tr style={{ borderTop: '2px solid #2F2F45', background: 'rgba(108,99,255,0.06)' }}>
													<td colSpan="3" style={{ padding: '0.9rem 1.2rem', fontSize: '0.875rem', fontWeight: 700, color: '#B0B0C3' }}>
														<i className="fas fa-calculator" style={{ marginRight: '8px', color: '#6C63FF' }} />
														Grand Total
													</td>
													<td style={{ padding: '0.9rem 1.2rem', fontSize: '1rem', fontWeight: 800, color: '#6C63FF' }}>
														₹{parseFloat(grandTotal).toFixed(2)}
													</td>
												</tr>
											</tfoot>
										</table>
									</div>
								</div>
							</>
						) : (
							/* Empty state */
							<div style={{
								background: '#1E1E2F', border: '1px solid #2F2F45',
								borderRadius: '16px', padding: '4rem 2rem',
								textAlign: 'center',
							}}>
								<div style={{
									width: '64px', height: '64px', borderRadius: '16px',
									background: 'rgba(108,99,255,0.1)',
									display: 'flex', alignItems: 'center', justifyContent: 'center',
									margin: '0 auto 1.25rem',
								}}>
									<i className="fas fa-inbox" style={{ fontSize: '1.75rem', color: '#2F2F45' }} />
								</div>
								<p style={{ color: '#B0B0C3', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
									No expenses found
								</p>
								<p style={{ color: '#2F2F45', fontSize: '0.8rem' }}>
									{formatDate(fromDate)} → {formatDate(toDate)}
								</p>
							</div>
						)}
					</div>
				)}
			</div>

			<ToastContainer theme="dark" position="top-right" />
		</>
	);
};

export default ExpenseReport;
