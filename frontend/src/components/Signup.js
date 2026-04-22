import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, Link } from 'react-router-dom';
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
};

const Signup = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ FullName: '', Email: '', Password: '' });
	const [loading, setLoading] = useState(false);
	const [focusedField, setFocusedField] = useState(null);

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			const payload = {
				FullName: formData.FullName,
				Email: formData.Email,
				Password: formData.Password,
			};
			console.log('[Signup] Sending payload:', payload); // debug log
			const response = await fetch('http://127.0.0.1:8000/api/signup', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			const data = await response.json();
			if (response.status === 201) {
				toast.success('Account created! Please log in.');
				setTimeout(() => navigate('/login'), 2000);
			} else {
				toast.error(data.message || 'Signup failed. Please try again.');
			}
		} catch (err) {
			console.error('[Signup] Network/unexpected error:', err);
			toast.error('Something went wrong. Try again');
		} finally {
			setLoading(false);
		}
	};

	const getInput = (field) => ({
		...baseInput,
		borderColor: focusedField === field ? '#6C63FF' : '#2F2F45',
		boxShadow: focusedField === field ? '0 0 0 3px rgba(108,99,255,0.2)' : 'none',
	});

	const fields = [
		{ name: 'FullName', type: 'text', icon: 'fa-user', label: 'Full Name', placeholder: 'John Doe' },
		{ name: 'Email', type: 'email', icon: 'fa-envelope', label: 'Email Address', placeholder: 'you@example.com' },
		{ name: 'Password', type: 'password', icon: 'fa-lock', label: 'Password', placeholder: '••••••••' },
	];

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				padding: '2rem 1rem', position: 'relative', overflow: 'hidden',
			}}>
				<div style={{ position: 'fixed', bottom: '-30%', left: '-20%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,99,255,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

				<div style={{
					background: '#1E1E2F', border: '1px solid #2F2F45',
					borderRadius: '20px', padding: '2.5rem 2rem',
					width: '100%', maxWidth: '440px',
					boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					animation: 'fadeIn 0.45s ease both',
					position: 'relative', zIndex: 1,
				}}>
					{/* Header */}
					<div style={{ marginBottom: '2rem' }}>
						<div style={{
							width: '52px', height: '52px', borderRadius: '12px',
							background: 'rgba(108,99,255,0.15)',
							display: 'flex', alignItems: 'center', justifyContent: 'center',
							marginBottom: '1.25rem',
						}}>
							<i className="fas fa-user-plus" style={{ fontSize: '1.3rem', color: '#6C63FF' }} />
						</div>
						<h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>Create account</h1>
						<p style={{ color: '#B0B0C3', fontSize: '0.875rem' }}>Start tracking your expenses for free</p>
					</div>

					<form onSubmit={handleSubmit}>
						{fields.map(({ name, type, icon, label, placeholder }) => (
							<div key={name} style={{ marginBottom: '1.25rem' }}>
								<label style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
									<i className={`fas ${icon}`} style={{ color: '#6C63FF', fontSize: '0.75rem' }} /> {label}
								</label>
								<div style={{ position: 'relative' }}>
									<i className={`fas ${icon}`} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0C3', fontSize: '0.875rem', pointerEvents: 'none' }} />
									<input
										type={type}
										name={name}
										value={formData[name]}
										onChange={handleChange}
										onFocus={() => setFocusedField(name)}
										onBlur={() => setFocusedField(null)}
										required
										placeholder={placeholder}
										style={getInput(name)}
									/>
								</div>
							</div>
						))}

						<div style={{ marginTop: '0.5rem' }}>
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
									transition: 'all 0.3s ease', fontFamily: 'inherit',
								}}
								onMouseEnter={e => { if (!loading) { e.currentTarget.style.background = '#857dff'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
								onMouseLeave={e => { e.currentTarget.style.background = loading ? '#4a44b3' : '#6C63FF'; e.currentTarget.style.transform = 'none'; }}
							>
								{loading
									? <><i className="fas fa-circle-notch fa-spin" /> Creating account...</>
									: <><i className="fas fa-user-plus" /> Create Account</>
								}
							</button>
						</div>
					</form>

					<p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#B0B0C3', fontSize: '0.875rem' }}>
						Already have an account?{' '}
						<Link to="/login" style={{ color: '#6C63FF', textDecoration: 'none', fontWeight: 600 }}>
							Sign in →
						</Link>
					</p>
				</div>
			</div>
			<ToastContainer theme="dark" position="top-right" />
		</>
	);
};

export default Signup;
