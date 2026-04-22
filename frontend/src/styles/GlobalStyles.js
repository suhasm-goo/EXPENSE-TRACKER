
import React from 'react';

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #121212;
      --bg-card:   #1E1E2F;
      --bg-input:  #2A2A3D;
      --text:      #FFFFFF;
      --text-sec:  #B0B0C3;
      --accent:    #6C63FF;
      --accent-h:  #857dff;
      --border:    #2F2F45;
      --danger:    #FF5C5C;
      --success:   #4CAF7D;
      --info:      #4FC3F7;
      --r-sm:      8px;
      --r-md:      12px;
      --r-lg:      16px;
      --t:         0.3s ease;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--bg);
      color: var(--text);
      -webkit-font-smoothing: antialiased;
      min-height: 100vh;
    }

    /* ── Page fade-in ─────────────────────────── */
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-20px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(108,99,255,0.4); }
      50%       { box-shadow: 0 0 0 8px rgba(108,99,255,0); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position:  200% 0; }
    }

    .page-fade { animation: fadeIn 0.45s ease both; }

    /* ── App shell ────────────────────────────── */
    .App {
      margin-left: 72px;
      min-height: 100vh;
      background: var(--bg);
      transition: margin-left var(--t);
    }
    @media (max-width: 768px) { .App { margin-left: 60px; } }
    @media (max-width: 480px) { .App { margin-left: 50px; } }

    /* ── Sidebar ──────────────────────────────── */
    .sidebar {
      position: fixed; top: 0; left: 0; height: 100vh; z-index: 100;
      width: 72px;
      background: var(--bg-card);
      border-right: 1px solid var(--border);
      display: flex; flex-direction: column;
      overflow: hidden;
      transition: width var(--t);
      box-shadow: 4px 0 20px rgba(0,0,0,0.4);
    }
    .sidebar:hover { width: 240px; }

    .sidebar-logo {
      display: flex; align-items: center; gap: 14px;
      padding: 20px 22px; text-decoration: none;
      border-bottom: 1px solid var(--border);
      min-height: 68px; flex-shrink: 0;
    }
    .sidebar-logo .logo-icon {
      font-size: 1.4rem; color: var(--accent); flex-shrink: 0;
      width: 28px; text-align: center;
    }
    .sidebar-logo .logo-text {
      font-size: 1rem; font-weight: 700; color: var(--text);
      white-space: nowrap; opacity: 0; transition: opacity var(--t);
    }
    .sidebar:hover .logo-text { opacity: 1; }

    .sidebar-nav { flex: 1; padding: 12px 0; overflow-y: auto; overflow-x: hidden; }
    .sidebar-nav ul { list-style: none; }

    .nav-divider {
      height: 1px; background: var(--border);
      margin: 8px 16px;
    }

    .nav-item a, .nav-item button {
      display: flex; align-items: center; gap: 14px;
      padding: 12px 22px; text-decoration: none;
      color: var(--text-sec); font-size: 0.875rem; font-weight: 500;
      background: none; border: none; width: 100%; cursor: pointer;
      border-left: 3px solid transparent;
      transition: all var(--t); white-space: nowrap; border-radius: 0;
    }
    .nav-item a:hover, .nav-item button:hover {
      color: var(--text); background: rgba(108,99,255,0.1);
      border-left-color: var(--accent);
    }
    .nav-item a.active {
      color: var(--accent); background: rgba(108,99,255,0.15);
      border-left-color: var(--accent);
    }
    .nav-item .nav-icon {
      font-size: 1rem; flex-shrink: 0; width: 24px; text-align: center;
    }
    .nav-item .nav-text {
      opacity: 0; transition: opacity var(--t); font-size: 0.875rem;
    }
    .sidebar:hover .nav-text { opacity: 1; }

    .nav-item .logout-icon { color: var(--danger); }
    .nav-item button.logout-btn:hover { color: var(--danger); background: rgba(255,92,92,0.1); border-left-color: var(--danger); }

    /* ── Page wrapper ─────────────────────────── */
    .page-wrapper {
      min-height: 100vh; padding: 2rem 2.5rem;
      display: flex; align-items: flex-start; justify-content: center;
    }
    .page-wrapper.center { align-items: center; }
    @media (max-width: 768px) { .page-wrapper { padding: 1.5rem 1rem; } }

    /* ── Cards ────────────────────────────────── */
    .card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--r-lg);
      padding: 2rem;
      box-shadow: 0 4px 24px rgba(0,0,0,0.3);
      transition: transform var(--t), box-shadow var(--t);
    }
    .card:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(0,0,0,0.5); }

    /* ── Form card ────────────────────────────── */
    .form-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--r-lg);
      padding: 2.5rem 2rem;
      width: 100%; max-width: 480px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.4);
      animation: fadeIn 0.45s ease both;
    }
    .form-card.wide { max-width: 900px; }

    .form-header { margin-bottom: 2rem; }
    .form-icon {
      width: 52px; height: 52px; border-radius: var(--r-md);
      background: rgba(108,99,255,0.15);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.3rem; color: var(--accent); margin-bottom: 1rem;
    }
    .form-title { font-size: 1.5rem; font-weight: 700; color: var(--text); margin-bottom: 0.35rem; }
    .form-subtitle { font-size: 0.875rem; color: var(--text-sec); }

    /* ── Form controls ────────────────────────── */
    .form-group { margin-bottom: 1.25rem; }
    .form-label {
      display: flex; align-items: center; gap: 8px;
      font-size: 0.8125rem; font-weight: 600; color: var(--text-sec);
      margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.04em;
    }
    .form-label i { font-size: 0.8rem; color: var(--accent); }

    .input-wrap { position: relative; display: flex; align-items: center; }
    .input-icon {
      position: absolute; left: 14px; color: var(--text-sec); font-size: 0.875rem;
      pointer-events: none; z-index: 1;
    }
    .form-input {
      width: 100%; padding: 0.75rem 1rem 0.75rem 2.75rem;
      background: var(--bg-input); border: 1px solid var(--border);
      border-radius: var(--r-md); color: var(--text); font-size: 0.9rem;
      font-family: inherit; outline: none;
      transition: border-color var(--t), box-shadow var(--t);
      appearance: none; -webkit-appearance: none;
    }
    .form-input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(108,99,255,0.2);
    }
    .form-input::placeholder { color: var(--border); }
    .form-input::-webkit-calendar-picker-indicator { filter: invert(0.7); cursor: pointer; }

    /* ── Buttons ──────────────────────────────── */
    .btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 0.75rem 1.5rem; border: none; border-radius: var(--r-md);
      font-size: 0.9rem; font-weight: 600; font-family: inherit;
      cursor: pointer; text-decoration: none;
      transition: all var(--t); white-space: nowrap;
    }
    .btn:active { transform: scale(0.97); }

    .btn-primary {
      background: var(--accent); color: #fff;
      box-shadow: 0 4px 14px rgba(108,99,255,0.35);
    }
    .btn-primary:hover { background: var(--accent-h); box-shadow: 0 6px 20px rgba(108,99,255,0.5); transform: translateY(-2px); }

    .btn-danger  { background: rgba(255,92,92,0.15); color: var(--danger); border: 1px solid rgba(255,92,92,0.3); }
    .btn-danger:hover  { background: var(--danger); color: #fff; transform: translateY(-1px); }

    .btn-info    { background: rgba(79,195,247,0.15); color: var(--info); border: 1px solid rgba(79,195,247,0.3); }
    .btn-info:hover    { background: var(--info); color: #111; transform: translateY(-1px); }

    .btn-secondary { background: rgba(176,176,195,0.1); color: var(--text-sec); border: 1px solid var(--border); }
    .btn-secondary:hover { background: rgba(176,176,195,0.2); color: var(--text); transform: translateY(-1px); }

    .btn-full { width: 100%; justify-content: center; }
    .btn-sm   { padding: 0.45rem 1rem; font-size: 0.8rem; }

    /* ── Tables ───────────────────────────────── */
    .table-wrapper {
      width: 100%; overflow-x: auto; border-radius: var(--r-md);
      border: 1px solid var(--border);
    }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table thead tr {
      background: rgba(108,99,255,0.08);
      border-bottom: 2px solid var(--border);
    }
    .data-table th {
      padding: 0.9rem 1.2rem; text-align: left;
      font-size: 0.75rem; font-weight: 700; color: var(--accent);
      text-transform: uppercase; letter-spacing: 0.06em;
    }
    .data-table td {
      padding: 0.85rem 1.2rem; font-size: 0.875rem;
      color: var(--text-sec); border-top: 1px solid var(--border);
    }
    .data-table tbody tr:nth-child(even) td { background: rgba(255,255,255,0.02); }
    .data-table tbody tr:hover td { background: rgba(108,99,255,0.05); color: var(--text); }
    .data-table tfoot tr td {
      border-top: 2px solid var(--border);
      font-weight: 700; color: var(--accent); font-size: 0.95rem;
    }

    /* ── Stat cards ───────────────────────────── */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 1.25rem; margin-bottom: 2rem;
    }
    .stat-card {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: var(--r-lg); padding: 1.5rem 1.25rem;
      display: flex; flex-direction: column; gap: 0.75rem;
      transition: transform var(--t), box-shadow var(--t);
      animation: fadeIn 0.5s ease both;
    }
    .stat-card:hover { transform: translateY(-4px); box-shadow: 0 8px 28px rgba(0,0,0,0.5); }
    .stat-icon {
      width: 40px; height: 40px; border-radius: var(--r-sm);
      background: rgba(108,99,255,0.15);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.05rem; color: var(--accent);
    }
    .stat-label { font-size: 0.75rem; font-weight: 600; color: var(--text-sec); text-transform: uppercase; letter-spacing: 0.05em; }
    .stat-value { font-size: 1.75rem; font-weight: 700; color: var(--text); line-height: 1; }

    /* ── Action cards ─────────────────────────── */
    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.25rem;
    }
    .action-card {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: var(--r-lg); padding: 1.75rem 1.5rem;
      display: flex; flex-direction: column; align-items: flex-start; gap: 0.75rem;
      cursor: pointer; transition: all var(--t);
      text-align: left;
    }
    .action-card:hover {
      border-color: var(--accent); transform: translateY(-4px);
      box-shadow: 0 8px 28px rgba(108,99,255,0.2);
      background: rgba(108,99,255,0.05);
    }
    .action-card-icon {
      width: 44px; height: 44px; border-radius: var(--r-sm);
      background: rgba(108,99,255,0.15);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem; color: var(--accent);
    }
    .action-card h4 { font-size: 0.9rem; font-weight: 700; color: var(--text); }
    .action-card p  { font-size: 0.8rem; color: var(--text-sec); }

    /* ── Modal ────────────────────────────────── */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 200;
      background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
      display: flex; align-items: center; justify-content: center;
      padding: 1rem;
      animation: fadeIn 0.2s ease both;
    }
    .modal-box {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: var(--r-lg); padding: 2rem;
      width: 100%; max-width: 480px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.6);
      animation: fadeIn 0.25s ease both;
    }
    .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
    .modal-title  { font-size: 1.1rem; font-weight: 700; display: flex; align-items: center; gap: 10px; }
    .modal-title i { color: var(--accent); }
    .modal-close  {
      background: none; border: none; color: var(--text-sec);
      font-size: 1.25rem; cursor: pointer; padding: 4px 8px;
      border-radius: var(--r-sm); transition: all var(--t);
    }
    .modal-close:hover { color: var(--text); background: var(--border); }
    .modal-footer { display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 1.5rem; }

    /* ── Section headings ─────────────────────── */
    .section-title {
      font-size: 1.1rem; font-weight: 700; color: var(--text);
      margin-bottom: 1.25rem; display: flex; align-items: center; gap: 10px;
    }
    .section-title::after {
      content: ''; flex: 1; height: 1px; background: var(--border);
    }

    /* ── Empty state ──────────────────────────── */
    .empty-state {
      text-align: center; padding: 3rem 1rem; color: var(--text-sec);
    }
    .empty-state i { font-size: 2.5rem; margin-bottom: 1rem; color: var(--border); display: block; }
    .empty-state p { font-size: 0.9rem; }

    /* ── Home hero ────────────────────────────── */
    .hero {
      text-align: center; max-width: 520px; width: 100%;
      padding: 3rem 2.5rem;
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: var(--r-lg); box-shadow: 0 8px 40px rgba(0,0,0,0.4);
      animation: fadeIn 0.5s ease both;
    }
    .hero-icon { font-size: 3rem; color: var(--accent); margin-bottom: 1.25rem; display: block; animation: pulse 2.5s infinite; }
    .hero h1   { font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem; }
    .hero p    { color: var(--text-sec); margin-bottom: 2rem; line-height: 1.6; }
    .hero-actions { display: flex; flex-direction: column; gap: 0.75rem; }

    /* ── Dashboard header ─────────────────────── */
    .dash-header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;
    }
    .dash-header h2 { font-size: 1.6rem; font-weight: 700; }
    .dash-header p  { color: var(--text-sec); font-size: 0.875rem; margin-top: 2px; }
    .dash-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(76,175,125,0.15); color: var(--success);
      border: 1px solid rgba(76,175,125,0.3); border-radius: 20px;
      padding: 6px 14px; font-size: 0.8rem; font-weight: 600;
    }

    /* ── Scrollbar ────────────────────────────── */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

    /* ── Responsive grid helpers ──────────────── */
    .report-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.25rem; align-items: flex-end; margin-bottom: 2rem;
    }
  `}</style>
);

export default GlobalStyles;
