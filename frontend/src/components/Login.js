import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, Link } from 'react-router-dom';
import GlobalStyles from '../styles/GlobalStyles';

// ── Reusable styled components ──────────────────
const inputStyle = {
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

function Login() {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ Email: '', Password: '' });
	const [loading, setLoading] = useState(false);
	const [focusedField, setFocusedField] = useState(null);

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			const response = await fetch('http://127.0.0.1:8000/api/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});
			const data = await response.json();
			if (response.status === 200) {
				toast.success('Login Successful!');
				localStorage.setItem('userId', data.userId);
				localStorage.setItem('userName', data.userName);
				setTimeout(() => navigate('/dashboard'), 1800);
			} else {
				toast.error(data.message);
			}
		} catch (error) {
			toast.error('Something went wrong. Try again');
		} finally {
			setLoading(false);
		}
	};

	const getInputStyle = (field) => ({
		...inputStyle,
		borderColor: focusedField === field ? '#6C63FF' : '#2F2F45',
		boxShadow: focusedField === field ? '0 0 0 3px rgba(108,99,255,0.2)' : 'none',
	});

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				padding: '2rem 1rem', position: 'relative', overflow: 'hidden',
			}}>
				{/* BG glow */}
				<div style={{ position: 'fixed', top: '-30%', right: '-20%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,99,255,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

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
							<i className="fas fa-sign-in-alt" style={{ fontSize: '1.3rem', color: '#6C63FF' }} />
						</div>
						<h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>Welcome back</h1>
						<p style={{ color: '#B0B0C3', fontSize: '0.875rem' }}>Sign in to your account to continue</p>
					</div>

					<form onSubmit={handleSubmit}>
						{/* Email */}
						<div style={{ marginBottom: '1.25rem' }}>
							<label style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
								<i className="fas fa-envelope" style={{ color: '#6C63FF', fontSize: '0.75rem' }} /> Email Address
							</label>
							<div style={{ position: 'relative' }}>
								<i className="fas fa-envelope" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0C3', fontSize: '0.875rem', pointerEvents: 'none' }} />
								<input
									type="email"
									name="Email"
									value={formData.Email}
									onChange={handleChange}
									onFocus={() => setFocusedField('email')}
									onBlur={() => setFocusedField(null)}
									required
									placeholder="you@example.com"
									style={getInputStyle('email')}
								/>
							</div>
						</div>

						{/* Password */}
						<div style={{ marginBottom: '1.75rem' }}>
							<label style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
								<i className="fas fa-lock" style={{ color: '#6C63FF', fontSize: '0.75rem' }} /> Password
							</label>
							<div style={{ position: 'relative' }}>
								<i className="fas fa-lock" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0C3', fontSize: '0.875rem', pointerEvents: 'none' }} />
								<input
									type="password"
									name="Password"
									value={formData.Password}
									onChange={handleChange}
									onFocus={() => setFocusedField('password')}
									onBlur={() => setFocusedField(null)}
									required
									placeholder="••••••••"
									style={getInputStyle('password')}
								/>
							</div>
						</div>

						{/* Submit */}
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
								? <><i className="fas fa-circle-notch fa-spin" /> Signing in...</>
								: <><i className="fas fa-sign-in-alt" /> Sign In</>
							}
						</button>
					</form>

					{/* Footer link */}
					<p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#B0B0C3', fontSize: '0.875rem' }}>
						Don't have an account?{' '}
						<Link to="/signup" style={{ color: '#6C63FF', textDecoration: 'none', fontWeight: 600 }}>
							Create one free →
						</Link>
					</p>
				</div>
			</div>
			<ToastContainer theme="dark" position="top-right" />
		</>
	);
}

export default Login;
