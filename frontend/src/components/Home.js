import React from 'react';
import { Link } from 'react-router-dom';
import GlobalStyles from '../styles/GlobalStyles';

function Home() {
	const userId = localStorage.getItem('userId');

	return (
		<>
			<GlobalStyles />
			<style>{`
				@keyframes floatIcon {
					0%, 100% { transform: translateY(0); }
					50%       { transform: translateY(-10px); }
				}
				.float-icon { animation: floatIcon 3s ease-in-out infinite; }
				.hero-btn { transition: all 0.3s ease; }
				.hero-btn:hover { transform: translateY(-2px); }
			`}</style>

			<div
				style={{
					minHeight: '100vh',
					background: '#121212',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					padding: '2rem 1rem',
				}}
			>
				{/* Subtle background decoration */}
				<div style={{
					position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
				}}>
					<div style={{
						position: 'absolute', top: '-20%', right: '-10%',
						width: '500px', height: '500px', borderRadius: '50%',
						background: 'radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%)',
					}} />
					<div style={{
						position: 'absolute', bottom: '-20%', left: '-10%',
						width: '400px', height: '400px', borderRadius: '50%',
						background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)',
					}} />
				</div>

				<div
					style={{
						position: 'relative', zIndex: 1, textAlign: 'center',
						maxWidth: '520px', width: '100%',
						background: '#1E1E2F',
						border: '1px solid #2F2F45',
						borderRadius: '20px',
						padding: '3.5rem 2.5rem',
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
						animation: 'fadeIn 0.5s ease both',
					}}
				>
					{/* Icon */}
					<div className="float-icon" style={{ marginBottom: '1.5rem' }}>
						<div style={{
							width: '80px', height: '80px', borderRadius: '20px',
							background: 'rgba(108,99,255,0.15)',
							display: 'flex', alignItems: 'center', justifyContent: 'center',
							margin: '0 auto',
							boxShadow: '0 0 30px rgba(108,99,255,0.2)',
						}}>
							<i className="fas fa-wallet" style={{ fontSize: '2rem', color: '#6C63FF' }} />
						</div>
					</div>

					<h1 style={{
						fontSize: '2rem', fontWeight: 800, color: '#FFFFFF',
						marginBottom: '0.75rem', lineHeight: 1.2,
					}}>
						Daily Expense Tracker
					</h1>

					<p style={{
						color: '#B0B0C3', fontSize: '1rem', lineHeight: 1.7,
						marginBottom: '2.5rem', maxWidth: '380px', margin: '0 auto 2.5rem',
					}}>
						Take control of your finances. Track, manage, and analyze your daily expenses with ease.
					</p>

					{/* Feature pills */}
					<div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
						{['📊 Smart Reports', '🔒 Secure', '⚡ Fast'].map(f => (
							<span key={f} style={{
								background: 'rgba(108,99,255,0.12)', color: '#B0B0C3',
								border: '1px solid rgba(108,99,255,0.2)',
								borderRadius: '20px', padding: '5px 14px', fontSize: '0.8rem',
							}}>{f}</span>
						))}
					</div>

					{/* CTA */}
					<div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
						{userId ? (
							<Link
								to="/dashboard"
								className="hero-btn"
								style={{
									display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
									padding: '0.875rem 1.5rem',
									background: '#6C63FF', color: '#fff', textDecoration: 'none',
									borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem',
									boxShadow: '0 6px 20px rgba(108,99,255,0.4)',
								}}
							>
								<i className="fas fa-tachometer-alt" />
								Go to Dashboard
							</Link>
						) : (
							<>
								<Link
									to="/signup"
									className="hero-btn"
									style={{
										display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
										padding: '0.875rem 1.5rem',
										background: '#6C63FF', color: '#fff', textDecoration: 'none',
										borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem',
										boxShadow: '0 6px 20px rgba(108,99,255,0.4)',
									}}
								>
									<i className="fas fa-user-plus" />
									Create Free Account
								</Link>
								<Link
									to="/login"
									className="hero-btn"
									style={{
										display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
										padding: '0.875rem 1.5rem',
										background: 'rgba(108,99,255,0.1)', color: '#6C63FF',
										border: '1px solid rgba(108,99,255,0.3)',
										textDecoration: 'none', borderRadius: '12px', fontWeight: 600, fontSize: '0.95rem',
									}}
								>
									<i className="fas fa-sign-in-alt" />
									Sign In
								</Link>
							</>
						)}
					</div>
				</div>
			</div>
		</>
	);
}

export default Home;
