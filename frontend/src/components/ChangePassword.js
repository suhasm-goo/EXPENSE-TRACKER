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
};

const ChangePassword = () => {
	const navigate = useNavigate();
	const userId   = localStorage.getItem('userId');

	const [formData, setFormData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
	const [loading,  setLoading]  = useState(false);
	const [focused,  setFocused]  = useState(null);
	const [strength, setStrength] = useState(0); // 0-4

	useEffect(() => { if (!userId) navigate('/login'); }, []);

	const handleChange = (e) => {
		const updated = { ...formData, [e.target.name]: e.target.value };
		setFormData(updated);
		if (e.target.name === 'newPassword') {
			setStrength(calcStrength(e.target.value));
		}
	};

	const calcStrength = (pwd) => {
		let score = 0;
		if (pwd.length >= 8)             score++;
		if (/[A-Z]/.test(pwd))           score++;
		if (/[0-9]/.test(pwd))           score++;
		if (/[^A-Za-z0-9]/.test(pwd))    score++;
		return score;
	};

	const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'];
	const strengthColor = ['', '#FF5C5C', '#FFB300', '#4FC3F7', '#4CAF7D'];

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (formData.newPassword !== formData.confirmPassword) {
			toast.error('New password and confirm password do not match');
			return;
		}
		if (formData.newPassword.length < 6) {
			toast.error('New password must be at least 6 characters');
			return;
		}
		setLoading(true);
		try {
			const res = await fetch(`http://127.0.0.1:8000/api/change_password/${userId}/`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ oldPassword: formData.oldPassword, newPassword: formData.newPassword }),
			});
			if (res.status === 200) {
				toast.success('Password changed successfully!');
				setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
				setStrength(0);
			} else {
				const data = await res.json();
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
	});

	const fields = [
		{ name: 'oldPassword',     icon: 'fa-lock',      label: 'Current Password',  placeholder: 'Enter current password' },
		{ name: 'newPassword',     icon: 'fa-lock-open', label: 'New Password',       placeholder: 'Enter new password' },
		{ name: 'confirmPassword', icon: 'fa-check-circle', label: 'Confirm Password',placeholder: 'Re-enter new password' },
	];

	const passwordsMatch = formData.newPassword && formData.confirmPassword
		&& formData.newPassword === formData.confirmPassword;
	const passwordsMismatch = formData.confirmPassword && !passwordsMatch;

	return (
		<>
			<GlobalStyles />
			<div style={{
				minHeight: '100vh', background: '#121212',
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				padding: '2rem 1rem', position: 'relative', overflow: 'hidden',
			}}>
				{/* BG glow */}
				<div style={{ position: 'fixed', bottom: '-20%', right: '-10%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

				<div style={{
					position: 'relative', zIndex: 1,
					background: '#1E1E2F',
					border: '1px solid #2F2F45',
					borderRadius: '20px',
					padding: '2.5rem 2rem',
					width: '100%', maxWidth: '460px',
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
							<i className="fas fa-key" style={{ fontSize: '1.3rem', color: '#6C63FF' }} />
						</div>
						<h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>Change Password</h1>
						<p style={{ color: '#B0B0C3', fontSize: '0.875rem' }}>Secure your account with a new password</p>
					</div>

					<form onSubmit={handleSubmit}>
						{fields.map(({ name, icon, label, placeholder }) => (
							<div key={name} style={{ marginBottom: '1.25rem' }}>
								<label style={{
									display: 'flex', alignItems: 'center', gap: '7px',
									fontSize: '0.78rem', fontWeight: 600, color: '#B0B0C3',
									marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em',
								}}>
									<i className={`fas ${icon}`} style={{ color: '#6C63FF', fontSize: '0.72rem' }} />
									{label}
								</label>
								<div style={{ position: 'relative' }}>
									<i className={`fas ${icon}`} style={{
										position: 'absolute', left: '14px', top: '50%',
										transform: 'translateY(-50%)', color: '#B0B0C3',
										fontSize: '0.875rem', pointerEvents: 'none',
									}} />
									<input
										type="password"
										name={name}
										value={formData[name]}
										onChange={handleChange}
										onFocus={() => setFocused(name)}
										onBlur={() => setFocused(null)}
										required
										placeholder={placeholder}
										style={{
											...inp(name),
											...(name === 'confirmPassword' && passwordsMismatch
												? { borderColor: '#FF5C5C', boxShadow: '0 0 0 3px rgba(255,92,92,0.2)' }
												: {}),
											...(name === 'confirmPassword' && passwordsMatch
												? { borderColor: '#4CAF7D', boxShadow: '0 0 0 3px rgba(76,175,125,0.2)' }
												: {}),
										}}
									/>
									{/* Match indicator for confirm field */}
									{name === 'confirmPassword' && formData.confirmPassword && (
										<div style={{
											position: 'absolute', right: '12px', top: '50%',
											transform: 'translateY(-50%)',
											fontSize: '0.875rem',
											color: passwordsMatch ? '#4CAF7D' : '#FF5C5C',
										}}>
											<i className={`fas ${passwordsMatch ? 'fa-check' : 'fa-times'}`} />
										</div>
									)}
								</div>

								{/* Password strength bar for new password */}
								{name === 'newPassword' && formData.newPassword && (
									<div style={{ marginTop: '8px' }}>
										<div style={{ display: 'flex', gap: '4px', marginBottom: '5px' }}>
											{[1, 2, 3, 4].map(i => (
												<div key={i} style={{
													flex: 1, height: '4px', borderRadius: '2px',
													background: i <= strength ? strengthColor[strength] : '#2F2F45',
													transition: 'background 0.3s ease',
												}} />
											))}
										</div>
										<span style={{ fontSize: '0.72rem', color: strengthColor[strength], fontWeight: 600 }}>
											{strengthLabel[strength]} password
										</span>
									</div>
								)}
							</div>
						))}

						{/* Security tips */}
						<div style={{
							background: 'rgba(108,99,255,0.06)',
							border: '1px solid rgba(108,99,255,0.15)',
							borderRadius: '10px', padding: '0.875rem 1rem',
							marginBottom: '1.5rem',
						}}>
							<p style={{ fontSize: '0.78rem', color: '#B0B0C3', fontWeight: 600, marginBottom: '6px' }}>
								<i className="fas fa-shield-alt" style={{ color: '#6C63FF', marginRight: '6px' }} />
								Password tips
							</p>
							{[
								'At least 8 characters long',
								'Include uppercase & lowercase letters',
								'Add numbers and special characters',
							].map(tip => (
								<p key={tip} style={{ fontSize: '0.75rem', color: '#B0B0C3', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
									<i className="fas fa-dot-circle" style={{ fontSize: '0.45rem', color: '#6C63FF' }} />
									{tip}
								</p>
							))}
						</div>

						<button
							type="submit"
							disabled={loading || passwordsMismatch}
							style={{
								width: '100%', padding: '0.875rem', borderRadius: '10px',
								background: (loading || passwordsMismatch) ? '#4a44b3' : '#6C63FF',
								color: '#fff', border: 'none', fontWeight: 700,
								fontSize: '0.95rem', cursor: (loading || passwordsMismatch) ? 'not-allowed' : 'pointer',
								display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
								boxShadow: '0 4px 14px rgba(108,99,255,0.35)',
								transition: 'all 0.3s ease', fontFamily: 'inherit',
							}}
							onMouseEnter={e => { if (!loading && !passwordsMismatch) { e.currentTarget.style.background = '#857dff'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
							onMouseLeave={e => { e.currentTarget.style.background = (loading || passwordsMismatch) ? '#4a44b3' : '#6C63FF'; e.currentTarget.style.transform = 'none'; }}
						>
							{loading
								? <><i className="fas fa-circle-notch fa-spin" /> Updating…</>
								: <><i className="fas fa-key" /> Change Password</>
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
};

export default ChangePassword;
