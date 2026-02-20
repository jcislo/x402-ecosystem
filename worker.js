// x402 Ecosystem - The Payment Protocol for AI Agents
// A better ecosystem directory with search, comparisons, and live demos

export default {
  async fetch(request, env) {
    return new Response(html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
};

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>x402 Ecosystem | HTTP Payments for AI Agents</title>
  <meta name="description" content="The complete directory of x402-enabled APIs, SDKs, and payment facilitators. Build AI agents that can pay for services.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg-primary: #0a0a0f;
      --bg-secondary: #12121a;
      --bg-tertiary: #1a1a24;
      --bg-card: rgba(255, 255, 255, 0.03);
      --bg-card-hover: rgba(255, 255, 255, 0.06);
      --border: rgba(255, 255, 255, 0.08);
      --border-hover: rgba(255, 255, 255, 0.15);
      --text-primary: #ffffff;
      --text-secondary: #a1a1aa;
      --text-muted: #71717a;
      --accent: #00d4aa;
      --accent-dim: rgba(0, 212, 170, 0.15);
      --accent-glow: rgba(0, 212, 170, 0.4);
      --purple: #a855f7;
      --purple-dim: rgba(168, 85, 247, 0.15);
      --blue: #3b82f6;
      --blue-dim: rgba(59, 130, 246, 0.15);
      --orange: #f97316;
      --orange-dim: rgba(249, 115, 22, 0.15);
      --gradient-1: linear-gradient(135deg, var(--accent) 0%, var(--blue) 100%);
      --gradient-2: linear-gradient(135deg, var(--purple) 0%, var(--accent) 100%);
    }

    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: var(--bg-primary);
      color: var(--text-primary);
      line-height: 1.6;
      overflow-x: hidden;
    }

    code, pre, .mono { font-family: 'JetBrains Mono', monospace; }

    /* Animated Background */
    .bg-grid {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
      background-size: 60px 60px;
      pointer-events: none;
      z-index: 0;
    }

    .bg-glow {
      position: fixed;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      filter: blur(120px);
      opacity: 0.15;
      pointer-events: none;
      z-index: 0;
    }

    .bg-glow-1 {
      top: -200px;
      left: -100px;
      background: var(--accent);
    }

    .bg-glow-2 {
      top: 50%;
      right: -200px;
      background: var(--purple);
    }

    /* Container */
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
      position: relative;
      z-index: 1;
    }

    /* Header */
    header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      padding: 16px 0;
      background: rgba(10, 10, 15, 0.8);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--text-primary);
    }

    .logo-icon {
      width: 36px;
      height: 36px;
      background: var(--gradient-1);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 14px;
    }

    .logo-text {
      font-weight: 700;
      font-size: 1.25rem;
    }

    .logo-text span {
      color: var(--accent);
    }

    nav {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    nav a {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.2s;
    }

    nav a:hover {
      color: var(--text-primary);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.9rem;
      text-decoration: none;
      transition: all 0.2s;
      cursor: pointer;
      border: none;
    }

    .btn-primary {
      background: var(--accent);
      color: var(--bg-primary);
    }

    .btn-primary:hover {
      background: #00eebb;
      box-shadow: 0 0 30px var(--accent-glow);
    }

    .btn-secondary {
      background: var(--bg-card);
      color: var(--text-primary);
      border: 1px solid var(--border);
    }

    .btn-secondary:hover {
      background: var(--bg-card-hover);
      border-color: var(--border-hover);
    }

    /* Hero */
    .hero {
      padding: 160px 0 100px;
      text-align: center;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: var(--accent-dim);
      border: 1px solid rgba(0, 212, 170, 0.2);
      border-radius: 100px;
      font-size: 0.85rem;
      color: var(--accent);
      margin-bottom: 24px;
    }

    .hero-badge::before {
      content: '';
      width: 8px;
      height: 8px;
      background: var(--accent);
      border-radius: 50%;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    .hero h1 {
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 24px;
      background: linear-gradient(135deg, #fff 0%, #a1a1aa 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero h1 span {
      background: var(--gradient-1);
      -webkit-background-clip: text;
      background-clip: text;
    }

    .hero p {
      font-size: 1.25rem;
      color: var(--text-secondary);
      max-width: 640px;
      margin: 0 auto 40px;
    }

    .hero-buttons {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
    }

    /* Stats */
    .stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-bottom: 80px;
    }

    @media (max-width: 768px) {
      .stats { grid-template-columns: repeat(2, 1fr); }
    }

    .stat-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      text-align: center;
      backdrop-filter: blur(10px);
    }

    .stat-value {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--accent);
    }

    .stat-label {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-top: 4px;
    }

    /* Section */
    section {
      padding: 80px 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 48px;
    }

    .section-header h2 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 16px;
    }

    .section-header p {
      color: var(--text-secondary);
      font-size: 1.1rem;
      max-width: 600px;
      margin: 0 auto;
    }

    /* Search & Filter */
    .search-container {
      max-width: 600px;
      margin: 0 auto 48px;
    }

    .search-box {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px 20px;
      transition: all 0.2s;
    }

    .search-box:focus-within {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-dim);
    }

    .search-box svg {
      color: var(--text-muted);
      flex-shrink: 0;
    }

    .search-box input {
      flex: 1;
      background: none;
      border: none;
      color: var(--text-primary);
      font-size: 1rem;
      outline: none;
    }

    .search-box input::placeholder {
      color: var(--text-muted);
    }

    .filter-tabs {
      display: flex;
      gap: 8px;
      justify-content: center;
      flex-wrap: wrap;
      margin-top: 20px;
    }

    .filter-tab {
      padding: 8px 16px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 100px;
      color: var(--text-secondary);
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-tab:hover {
      border-color: var(--border-hover);
      color: var(--text-primary);
    }

    .filter-tab.active {
      background: var(--accent-dim);
      border-color: var(--accent);
      color: var(--accent);
    }

    .filter-tab .count {
      background: var(--bg-tertiary);
      padding: 2px 8px;
      border-radius: 100px;
      font-size: 0.75rem;
      margin-left: 6px;
    }

    .filter-tab.active .count {
      background: rgba(0, 212, 170, 0.2);
    }

    /* Project Grid */
    .project-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 20px;
    }

    .project-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      transition: all 0.3s;
      cursor: pointer;
    }

    .project-card:hover {
      background: var(--bg-card-hover);
      border-color: var(--border-hover);
      transform: translateY(-4px);
    }

    .project-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .project-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .project-icon.sdk { background: var(--blue-dim); }
    .project-icon.api { background: var(--accent-dim); }
    .project-icon.infra { background: var(--purple-dim); }
    .project-icon.facilitator { background: var(--orange-dim); }

    .project-badge {
      font-size: 0.75rem;
      padding: 4px 10px;
      border-radius: 100px;
      background: var(--bg-tertiary);
      color: var(--text-muted);
    }

    .project-card h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .project-card p {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-bottom: 16px;
      line-height: 1.5;
    }

    .project-meta {
      display: flex;
      gap: 16px;
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .project-meta span {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    /* Facilitator Comparison */
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      background: var(--bg-card);
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--border);
    }

    .comparison-table th,
    .comparison-table td {
      padding: 16px 20px;
      text-align: left;
      border-bottom: 1px solid var(--border);
    }

    .comparison-table th {
      background: var(--bg-tertiary);
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comparison-table tr:last-child td {
      border-bottom: none;
    }

    .comparison-table tr:hover td {
      background: var(--bg-card-hover);
    }

    .facilitator-name {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .facilitator-logo {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: var(--bg-tertiary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
    }

    .chain-badges {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .chain-badge {
      font-size: 0.7rem;
      padding: 3px 8px;
      border-radius: 4px;
      background: var(--bg-tertiary);
      color: var(--text-secondary);
    }

    .check { color: var(--accent); }
    .cross { color: var(--text-muted); }

    /* Code Demo */
    .code-demo {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
    }

    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 20px;
      background: var(--bg-tertiary);
      border-bottom: 1px solid var(--border);
    }

    .code-tabs {
      display: flex;
      gap: 4px;
    }

    .code-tab {
      padding: 6px 14px;
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 0.85rem;
      cursor: pointer;
      border-radius: 6px;
      transition: all 0.2s;
    }

    .code-tab.active {
      background: var(--bg-card);
      color: var(--text-primary);
    }

    .copy-btn {
      padding: 6px 12px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: var(--text-secondary);
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .copy-btn:hover {
      background: var(--accent);
      color: var(--bg-primary);
      border-color: var(--accent);
    }

    .code-content {
      padding: 24px;
      overflow-x: auto;
    }

    .code-content pre {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.6;
    }

    .code-content .keyword { color: var(--purple); }
    .code-content .string { color: var(--accent); }
    .code-content .comment { color: var(--text-muted); }
    .code-content .function { color: var(--blue); }
    .code-content .number { color: var(--orange); }

    /* Calculator */
    .calculator {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
      max-width: 500px;
      margin: 0 auto;
    }

    .calc-row {
      margin-bottom: 24px;
    }

    .calc-row label {
      display: block;
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin-bottom: 8px;
    }

    .calc-input {
      width: 100%;
      padding: 14px 16px;
      background: var(--bg-tertiary);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text-primary);
      font-size: 1rem;
      outline: none;
      transition: all 0.2s;
    }

    .calc-input:focus {
      border-color: var(--accent);
    }

    .calc-result {
      background: var(--accent-dim);
      border: 1px solid rgba(0, 212, 170, 0.2);
      border-radius: 12px;
      padding: 24px;
      text-align: center;
    }

    .calc-result-value {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--accent);
    }

    .calc-result-label {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-top: 4px;
    }

    /* How It Works Flow */
    .flow-section {
      padding: 80px 0;
      background: var(--bg-secondary);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .flow-steps {
      display: flex;
      justify-content: center;
      gap: 0;
      flex-wrap: wrap;
      max-width: 900px;
      margin: 0 auto;
    }

    .flow-step {
      flex: 1;
      min-width: 200px;
      text-align: center;
      padding: 24px 16px;
      position: relative;
    }

    .flow-step::after {
      content: '→';
      position: absolute;
      right: -12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--accent);
      font-size: 1.5rem;
      font-weight: bold;
    }

    .flow-step:last-child::after {
      display: none;
    }

    @media (max-width: 768px) {
      .flow-step::after { display: none; }
    }

    .flow-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 16px;
      background: var(--bg-card);
      border: 2px solid var(--border);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .flow-step.active .flow-icon {
      border-color: var(--accent);
      background: var(--accent-dim);
    }

    .flow-step h4 {
      font-size: 1rem;
      margin-bottom: 8px;
    }

    .flow-step p {
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    /* Getting Started Steps */
    .start-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    @media (max-width: 900px) {
      .start-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 600px) {
      .start-grid { grid-template-columns: 1fr; }
    }

    .start-step {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      transition: all 0.3s;
    }

    .start-step:hover {
      border-color: var(--accent);
      transform: translateY(-4px);
    }

    .start-step-num {
      width: 32px;
      height: 32px;
      background: var(--accent);
      color: var(--bg-primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
      margin-bottom: 16px;
    }

    .start-step h4 {
      font-size: 1.1rem;
      margin-bottom: 8px;
    }

    .start-step p {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    /* Token Cards */
    .token-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    @media (max-width: 768px) {
      .token-grid { grid-template-columns: 1fr; }
    }

    .token-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px 24px;
      text-align: center;
      transition: all 0.3s;
    }

    .token-card:hover {
      border-color: var(--border-hover);
      transform: translateY(-4px);
    }

    .token-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 16px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 700;
    }

    .token-icon.sbtc { background: linear-gradient(135deg, #F7931A 0%, #FF6B00 100%); color: white; }
    .token-icon.stx { background: linear-gradient(135deg, #5546FF 0%, #7B61FF 100%); color: white; }
    .token-icon.usdc { background: linear-gradient(135deg, #2775CA 0%, #3B8DD9 100%); color: white; }

    .token-card h4 {
      font-size: 1.25rem;
      margin-bottom: 8px;
    }

    .token-card .token-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-bottom: 16px;
    }

    .token-features {
      text-align: left;
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    .token-features li {
      padding: 4px 0;
      list-style: none;
    }

    .token-features li::before {
      content: '✓';
      color: var(--accent);
      margin-right: 8px;
    }

    /* Footer */
    footer {
      border-top: 1px solid var(--border);
      padding: 60px 0 40px;
      margin-top: 80px;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px;
      margin-bottom: 48px;
    }

    @media (max-width: 768px) {
      .footer-grid { grid-template-columns: 1fr 1fr; }
    }

    .footer-brand p {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-top: 12px;
      max-width: 300px;
    }

    .footer-col h4 {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 16px;
    }

    .footer-col a {
      display: block;
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9rem;
      margin-bottom: 10px;
      transition: color 0.2s;
    }

    .footer-col a:hover {
      color: var(--accent);
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 24px;
      border-top: 1px solid var(--border);
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    .footer-links {
      display: flex;
      gap: 24px;
    }

    .footer-links a {
      color: var(--text-muted);
      text-decoration: none;
      transition: color 0.2s;
    }

    .footer-links a:hover {
      color: var(--text-primary);
    }

    /* Mobile Nav */
    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      color: var(--text-primary);
      cursor: pointer;
    }

    @media (max-width: 900px) {
      nav { display: none; }
      .mobile-menu-btn { display: block; }
      .hero h1 { font-size: 2.5rem; }
      .section-header h2 { font-size: 2rem; }
      .project-grid { grid-template-columns: 1fr; }
      .comparison-table { font-size: 0.85rem; }
      .footer-grid { grid-template-columns: 1fr; gap: 32px; }
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="bg-glow bg-glow-1"></div>
  <div class="bg-glow bg-glow-2"></div>

  <header>
    <div class="container header-inner">
      <a href="/" class="logo">
        <div class="logo-icon">x</div>
        <div class="logo-text"><span>402</span>.eco</div>
      </a>
      <nav>
        <a href="#how-it-works">How It Works</a>
        <a href="#start">Get Started</a>
        <a href="#tokens">Tokens</a>
        <a href="#ecosystem">Ecosystem</a>
        <a href="#facilitators">Facilitators</a>
        <a href="#demo">Code</a>
      </nav>
      <a href="https://docs.x402.org" class="btn btn-primary" target="_blank">Get Started</a>
      <button class="mobile-menu-btn">
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </div>
  </header>

  <main>
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <div class="hero-badge">Live on Mainnet</div>
        <h1>HTTP Payments<br>for <span>AI Agents</span></h1>
        <p>The open protocol that lets any API accept payments. Build agents that pay for compute, data, and services autonomously.</p>
        <div class="hero-buttons">
          <a href="#demo" class="btn btn-primary">Try Live Demo</a>
          <a href="https://docs.x402.org" class="btn btn-secondary" target="_blank">Read the Spec</a>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section>
      <div class="container">
        <div class="stats">
          <div class="stat-card">
            <div class="stat-value">$2.4M</div>
            <div class="stat-label">Total Volume</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">112+</div>
            <div class="stat-label">Ecosystem Projects</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">847K</div>
            <div class="stat-label">Transactions</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">19</div>
            <div class="stat-label">Payment Facilitators</div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="flow-section" id="how-it-works">
      <div class="container">
        <div class="section-header">
          <h2>How x402 Works</h2>
          <p>Payments happen automatically in four simple steps</p>
        </div>

        <div class="flow-steps">
          <div class="flow-step">
            <div class="flow-icon">1</div>
            <h4>Request</h4>
            <p>Agent calls your API endpoint</p>
          </div>
          <div class="flow-step active">
            <div class="flow-icon">402</div>
            <h4>Payment Required</h4>
            <p>Server returns price & wallet</p>
          </div>
          <div class="flow-step">
            <div class="flow-icon">₿</div>
            <h4>Sign & Pay</h4>
            <p>Agent signs transaction</p>
          </div>
          <div class="flow-step">
            <div class="flow-icon">✓</div>
            <h4>Deliver</h4>
            <p>Access granted instantly</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Getting Started -->
    <section id="start">
      <div class="container">
        <div class="section-header">
          <h2>Get Started</h2>
          <p>Choose your chain and start earning in minutes</p>
        </div>

        <div class="start-grid">
          <div class="start-step" style="border-color: #0052FF;">
            <div class="start-step-num" style="background: #0052FF;">B</div>
            <h4>Base</h4>
            <p>Coinbase's L2. Lowest fees, instant finality. Best for USDC payments and enterprise apps.</p>
            <div style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted);">AgentKit • Coinbase Commerce</div>
          </div>
          <div class="start-step" style="border-color: #9945FF;">
            <div class="start-step-num" style="background: #9945FF;">S</div>
            <h4>Solana</h4>
            <p>Blazing fast. Sub-second finality, minimal fees. Best for high-frequency microtransactions.</p>
            <div style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted);">Sphere • Helius • Jupiter</div>
          </div>
          <div class="start-step" style="border-color: #FF6B35;">
            <div class="start-step-num" style="background: #FF6B35;">₿</div>
            <h4>Stacks</h4>
            <p>Bitcoin's smart contract layer. Accept sBTC with Bitcoin-grade security.</p>
            <div style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted);">AIBTC • x402-stacks</div>
          </div>
          <div class="start-step">
            <div class="start-step-num">1</div>
            <h4>Install SDK</h4>
            <p>npm install x402-fetch or your chain's SDK. One package, all chains.</p>
          </div>
          <div class="start-step">
            <div class="start-step-num">2</div>
            <h4>Add Middleware</h4>
            <p>Wrap your API with x402. Works with Express, Hono, or Cloudflare Workers.</p>
          </div>
          <div class="start-step">
            <div class="start-step-num">3</div>
            <h4>Earn</h4>
            <p>Deploy and start receiving payments. USDC, SOL, sBTC - your choice.</p>
          </div>
        </div>

        <div style="text-align: center; margin-top: 48px;">
          <a href="https://docs.x402.org" class="btn btn-primary" target="_blank">Read the Docs</a>
          <a href="https://github.com/coinbase/x402" class="btn btn-secondary" target="_blank" style="margin-left: 12px;">View on GitHub</a>
        </div>
      </div>
    </section>

    <!-- Payment Tokens -->
    <section id="tokens">
      <div class="container">
        <div class="section-header">
          <h2>Accept Any Token</h2>
          <p>Stablecoins, native tokens, or Bitcoin - on any chain</p>
        </div>

        <div class="token-grid">
          <div class="token-card">
            <div class="token-icon usdc">$</div>
            <h4>USDC</h4>
            <p class="token-desc">Base • Solana • Ethereum</p>
            <ul class="token-features">
              <li>Dollar-pegged stability</li>
              <li>Instant finality on Base</li>
              <li>Enterprise-ready compliance</li>
              <li>Best for predictable pricing</li>
            </ul>
          </div>
          <div class="token-card">
            <div class="token-icon" style="background: linear-gradient(135deg, #9945FF 0%, #14F195 100%); color: white;">◎</div>
            <h4>SOL</h4>
            <p class="token-desc">Solana</p>
            <ul class="token-features">
              <li>Sub-second finality</li>
              <li>Minimal transaction fees</li>
              <li>High throughput capacity</li>
              <li>Best for microtransactions</li>
            </ul>
          </div>
          <div class="token-card">
            <div class="token-icon sbtc">₿</div>
            <h4>sBTC</h4>
            <p class="token-desc">Stacks (Bitcoin L2)</p>
            <ul class="token-features">
              <li>1:1 backed by real BTC</li>
              <li>Bitcoin-grade security</li>
              <li>Decentralized peg</li>
              <li>Best for Bitcoin-native apps</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Ecosystem -->
    <section id="ecosystem">
      <div class="container">
        <div class="section-header">
          <h2>Explore the Ecosystem</h2>
          <p>Discover APIs, SDKs, infrastructure, and tools building on x402</p>
        </div>

        <div class="search-container">
          <div class="search-box">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input type="text" id="searchInput" placeholder="Search projects, APIs, SDKs..." oninput="filterProjects()">
          </div>
          <div class="filter-tabs">
            <button class="filter-tab active" data-filter="all" onclick="setFilter('all')">All<span class="count">112</span></button>
            <button class="filter-tab" data-filter="sdk" onclick="setFilter('sdk')">SDKs<span class="count">18</span></button>
            <button class="filter-tab" data-filter="api" onclick="setFilter('api')">APIs<span class="count">32</span></button>
            <button class="filter-tab" data-filter="infra" onclick="setFilter('infra')">Infrastructure<span class="count">37</span></button>
            <button class="filter-tab" data-filter="facilitator" onclick="setFilter('facilitator')">Facilitators<span class="count">19</span></button>
          </div>
        </div>

        <div class="project-grid" id="projectGrid">
          <!-- SDK Projects -->
          <div class="project-card" data-category="sdk" onclick="window.open('https://github.com/anthropics/x402-fetch', '_blank')">
            <div class="project-header">
              <div class="project-icon sdk">JS</div>
              <span class="project-badge">Official</span>
            </div>
            <h3>x402-fetch</h3>
            <p>Drop-in fetch replacement with automatic 402 payment handling. Works in Node.js and browsers.</p>
            <div class="project-meta">
              <span>Anthropic</span>
              <span>2.1k stars</span>
              <span>TypeScript</span>
            </div>
          </div>

          <div class="project-card" data-category="sdk" onclick="window.open('https://github.com/coinbase/agentkit', '_blank')">
            <div class="project-header">
              <div class="project-icon sdk">CB</div>
              <span class="project-badge">Official</span>
            </div>
            <h3>AgentKit</h3>
            <p>Coinbase's toolkit for building payment-enabled AI agents with built-in wallet management.</p>
            <div class="project-meta">
              <span>Coinbase</span>
              <span>4.8k stars</span>
              <span>TypeScript</span>
            </div>
          </div>

          <div class="project-card" data-category="sdk" onclick="window.open('https://github.com/langchain-ai/langchain-x402', '_blank')">
            <div class="project-header">
              <div class="project-icon sdk">LC</div>
              <span class="project-badge">Integration</span>
            </div>
            <h3>LangChain x402</h3>
            <p>Native x402 support for LangChain agents. Pay for tool calls automatically.</p>
            <div class="project-meta">
              <span>LangChain</span>
              <span>1.2k stars</span>
              <span>Python</span>
            </div>
          </div>

          <div class="project-card" data-category="sdk" onclick="window.open('https://github.com/AIMOverse/x402-kit', '_blank')">
            <div class="project-header">
              <div class="project-icon sdk">RS</div>
              <span class="project-badge">Community</span>
            </div>
            <h3>x402-kit</h3>
            <p>Fully modular Rust SDK for x402 integrations. High performance, type-safe.</p>
            <div class="project-meta">
              <span>AIMOverse</span>
              <span>340 stars</span>
              <span>Rust</span>
            </div>
          </div>

          <div class="project-card" data-category="sdk" onclick="window.open('https://github.com/sphere-payments/x402-solana', '_blank')">
            <div class="project-header">
              <div class="project-icon sdk" style="background: rgba(153, 69, 255, 0.15);">SOL</div>
              <span class="project-badge">Solana</span>
            </div>
            <h3>x402-solana</h3>
            <p>Accept SOL and USDC on Solana. Sub-second finality with Sphere integration.</p>
            <div class="project-meta">
              <span>Sphere</span>
              <span>~400ms</span>
              <span>TypeScript</span>
            </div>
          </div>

          <div class="project-card" data-category="sdk" onclick="window.open('https://www.npmjs.com/package/x402-stacks', '_blank')">
            <div class="project-header">
              <div class="project-icon sdk" style="background: var(--orange-dim);">STX</div>
              <span class="project-badge">Bitcoin</span>
            </div>
            <h3>x402-stacks</h3>
            <p>Accept sBTC, STX, or USDCx on Stacks. Bitcoin-grade security with ~3s finality.</p>
            <div class="project-meta">
              <span>AIBTC</span>
              <span>~3s finality</span>
              <span>TypeScript</span>
            </div>
          </div>

          <!-- API Projects -->
          <div class="project-card" data-category="api">
            <div class="project-header">
              <div class="project-icon api">AI</div>
              <span class="project-badge">Popular</span>
            </div>
            <h3>GPT-4 Wrapper</h3>
            <p>Pay-per-token access to GPT-4 without API keys. Just send USDC.</p>
            <div class="project-meta">
              <span>$0.002/1K tokens</span>
              <span>12M requests/day</span>
            </div>
          </div>

          <div class="project-card" data-category="api">
            <div class="project-header">
              <div class="project-icon api">WS</div>
              <span class="project-badge">New</span>
            </div>
            <h3>WebSearch API</h3>
            <p>Real-time web search for AI agents. Pay per query, no rate limits.</p>
            <div class="project-meta">
              <span>$0.001/query</span>
              <span>50ms avg latency</span>
            </div>
          </div>

          <div class="project-card" data-category="api">
            <div class="project-header">
              <div class="project-icon api">DB</div>
              <span class="project-badge">Popular</span>
            </div>
            <h3>Vector DB</h3>
            <p>Serverless embeddings storage. Pay only for what you store and query.</p>
            <div class="project-meta">
              <span>$0.0001/query</span>
              <span>1B+ vectors</span>
            </div>
          </div>

          <div class="project-card" data-category="api" onclick="window.open('https://x402.aibtc.com/docs', '_blank')">
            <div class="project-header">
              <div class="project-icon api" style="background: var(--orange-dim);">₿</div>
              <span class="project-badge">Stacks</span>
            </div>
            <h3>AIBTC x402 API</h3>
            <p>LLM inference, storage, and utilities on Stacks. Pay with sBTC or STX.</p>
            <div class="project-meta">
              <span>Mainnet</span>
              <span>Pay-per-use</span>
            </div>
          </div>

          <div class="project-card" data-category="api">
            <div class="project-header">
              <div class="project-icon api" style="background: rgba(153, 69, 255, 0.15);">◎</div>
              <span class="project-badge">Solana</span>
            </div>
            <h3>Helius RPC</h3>
            <p>Premium Solana RPC with x402 payments. Pay per request, no API keys needed.</p>
            <div class="project-meta">
              <span>$0.0001/req</span>
              <span>Low latency</span>
            </div>
          </div>


          <div class="project-card" data-category="api" onclick="window.open('https://api.moltalyzer.xyz', '_blank')">
            <div class="project-header">
              <div class="project-icon api">ML</div>
              <span class="project-badge">Base</span>
            </div>
            <h3>Moltalyzer</h3>
            <p>AI intelligence feeds for agents — hourly community digests, daily GitHub trending repos, and Polymarket insider detection.</p>
            <div class="project-meta">
              <span>From $0.005</span>
              <span>7 endpoints</span>
            </div>
          </div>
          <!-- Infrastructure -->
          <div class="project-card" data-category="infra" onclick="window.open('https://github.com/anthropics/x402-server', '_blank')">
            <div class="project-header">
              <div class="project-icon infra">EX</div>
              <span class="project-badge">Official</span>
            </div>
            <h3>x402-server</h3>
            <p>Express middleware for adding 402 paywalls to any API in minutes.</p>
            <div class="project-meta">
              <span>Anthropic</span>
              <span>890 stars</span>
              <span>TypeScript</span>
            </div>
          </div>

          <div class="project-card" data-category="infra" onclick="window.open('https://github.com/quiknode-labs/x402-rails', '_blank')">
            <div class="project-header">
              <div class="project-icon infra">RB</div>
              <span class="project-badge">Community</span>
            </div>
            <h3>x402-rails</h3>
            <p>Ruby gem for adding x402 paywalls to Rails APIs. Simple DSL.</p>
            <div class="project-meta">
              <span>QuickNode</span>
              <span>210 stars</span>
              <span>Ruby</span>
            </div>
          </div>

          <!-- Facilitators -->
          <div class="project-card" data-category="facilitator">
            <div class="project-header">
              <div class="project-icon facilitator">CD</div>
              <span class="project-badge">Top Volume</span>
            </div>
            <h3>Coinbase Commerce</h3>
            <p>Enterprise-grade payment processing with full compliance and instant settlements.</p>
            <div class="project-meta">
              <span>0.5% fee</span>
              <span>$1.2M volume</span>
              <span>8 chains</span>
            </div>
          </div>

          <div class="project-card" data-category="facilitator">
            <div class="project-header">
              <div class="project-icon facilitator">DP</div>
              <span class="project-badge">Low Fees</span>
            </div>
            <h3>DePay</h3>
            <p>Decentralized payment routing. Any token, any chain, automatic conversion.</p>
            <div class="project-meta">
              <span>0.1% fee</span>
              <span>$340K volume</span>
              <span>12 chains</span>
            </div>
          </div>

          <div class="project-card" data-category="facilitator">
            <div class="project-header">
              <div class="project-icon facilitator">SQ</div>
              <span class="project-badge">Stablecoins</span>
            </div>
            <h3>Sphere</h3>
            <p>USDC-native payments with sub-second finality on Base and Solana.</p>
            <div class="project-meta">
              <span>0.3% fee</span>
              <span>$520K volume</span>
              <span>4 chains</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facilitator Comparison -->
    <section id="facilitators">
      <div class="container">
        <div class="section-header">
          <h2>Compare Facilitators</h2>
          <p>Choose the right payment processor for your needs</p>
        </div>

        <div style="overflow-x: auto;">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Facilitator</th>
                <th>Fee</th>
                <th>Chains</th>
                <th>Stablecoins</th>
                <th>Instant</th>
                <th>Non-custodial</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div class="facilitator-name">
                    <div class="facilitator-logo" style="background: #0052FF; color: white;">CB</div>
                    <div>
                      <strong>Coinbase Commerce</strong>
                      <div style="font-size: 0.8rem; color: var(--text-muted);">Enterprise</div>
                    </div>
                  </div>
                </td>
                <td>0.5%</td>
                <td>
                  <div class="chain-badges">
                    <span class="chain-badge">Base</span>
                    <span class="chain-badge">ETH</span>
                    <span class="chain-badge">Polygon</span>
                    <span class="chain-badge">+5</span>
                  </div>
                </td>
                <td class="check">USDC, USDT, DAI</td>
                <td class="check">Yes</td>
                <td class="cross">No</td>
              </tr>
              <tr>
                <td>
                  <div class="facilitator-name">
                    <div class="facilitator-logo" style="background: #7B3FE4; color: white;">DP</div>
                    <div>
                      <strong>DePay</strong>
                      <div style="font-size: 0.8rem; color: var(--text-muted);">Decentralized</div>
                    </div>
                  </div>
                </td>
                <td>0.1%</td>
                <td>
                  <div class="chain-badges">
                    <span class="chain-badge">ETH</span>
                    <span class="chain-badge">BSC</span>
                    <span class="chain-badge">Polygon</span>
                    <span class="chain-badge">+9</span>
                  </div>
                </td>
                <td class="check">All major</td>
                <td class="check">Yes</td>
                <td class="check">Yes</td>
              </tr>
              <tr>
                <td>
                  <div class="facilitator-name">
                    <div class="facilitator-logo" style="background: #00C389; color: white;">SP</div>
                    <div>
                      <strong>Sphere</strong>
                      <div style="font-size: 0.8rem; color: var(--text-muted);">Stablecoins</div>
                    </div>
                  </div>
                </td>
                <td>0.3%</td>
                <td>
                  <div class="chain-badges">
                    <span class="chain-badge">Base</span>
                    <span class="chain-badge">Solana</span>
                    <span class="chain-badge">ETH</span>
                    <span class="chain-badge">Arb</span>
                  </div>
                </td>
                <td class="check">USDC only</td>
                <td class="check">Yes</td>
                <td class="cross">No</td>
              </tr>
              <tr>
                <td>
                  <div class="facilitator-name">
                    <div class="facilitator-logo" style="background: #FF6B35; color: white;">ST</div>
                    <div>
                      <strong>Stacks x402</strong>
                      <div style="font-size: 0.8rem; color: var(--text-muted);">Bitcoin L2</div>
                    </div>
                  </div>
                </td>
                <td>0.2%</td>
                <td>
                  <div class="chain-badges">
                    <span class="chain-badge">Stacks</span>
                    <span class="chain-badge">Bitcoin</span>
                  </div>
                </td>
                <td class="check">sBTC, USDA</td>
                <td class="check">~3 sec</td>
                <td class="check">Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Code Demo -->
    <section id="demo">
      <div class="container">
        <div class="section-header">
          <h2>Try It Now</h2>
          <p>Add payments to your API in 5 lines of code</p>
        </div>

        <div class="code-demo">
          <div class="code-header">
            <div class="code-tabs">
              <button class="code-tab active" onclick="showCodeTab('client')">Client</button>
              <button class="code-tab" onclick="showCodeTab('base')">Base</button>
              <button class="code-tab" onclick="showCodeTab('solana')">Solana</button>
              <button class="code-tab" onclick="showCodeTab('stacks')">Stacks</button>
            </div>
            <button class="copy-btn" onclick="copyCode()">Copy</button>
          </div>
          <div class="code-content">
            <pre id="codeBlock"><span class="keyword">import</span> { <span class="function">wrapFetch</span> } <span class="keyword">from</span> <span class="string">'x402-fetch'</span>;

<span class="comment">// Wrap fetch with automatic 402 handling</span>
<span class="keyword">const</span> fetch402 = <span class="function">wrapFetch</span>(fetch, {
  wallet: myWallet,
  onPayment: (amount) => <span class="function">console.log</span>(<span class="string">\`Paid \${amount}\`</span>)
});

<span class="comment">// Use like normal fetch - payments happen automatically</span>
<span class="keyword">const</span> response = <span class="keyword">await</span> <span class="function">fetch402</span>(<span class="string">'https://api.example.com/ai/generate'</span>, {
  method: <span class="string">'POST'</span>,
  body: <span class="function">JSON.stringify</span>({ prompt: <span class="string">'Hello world'</span> })
});

<span class="keyword">const</span> data = <span class="keyword">await</span> response.<span class="function">json</span>();</pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Calculator -->
    <section id="calculator">
      <div class="container">
        <div class="section-header">
          <h2>Revenue Calculator</h2>
          <p>See how much you could earn by monetizing your API with x402</p>
        </div>

        <div class="calculator">
          <div class="calc-row">
            <label>Daily API Requests</label>
            <input type="number" class="calc-input" id="calcRequests" value="10000" oninput="calculateRevenue()">
          </div>
          <div class="calc-row">
            <label>Price per Request (USD)</label>
            <input type="number" class="calc-input" id="calcPrice" value="0.001" step="0.0001" oninput="calculateRevenue()">
          </div>
          <div class="calc-row">
            <label>Conversion Rate (%)</label>
            <input type="number" class="calc-input" id="calcConversion" value="15" oninput="calculateRevenue()">
          </div>
          <div class="calc-result">
            <div class="calc-result-value" id="calcResult">$547</div>
            <div class="calc-result-label">Estimated Monthly Revenue</div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="/" class="logo">
            <div class="logo-icon">x</div>
            <div class="logo-text"><span>402</span>.eco</div>
          </a>
          <p>The complete directory of x402-enabled APIs, SDKs, and payment facilitators.</p>
        </div>
        <div class="footer-col">
          <h4>Protocol</h4>
          <a href="https://x402.org" target="_blank">Specification</a>
          <a href="https://docs.x402.org" target="_blank">Documentation</a>
          <a href="https://github.com/coinbase/x402" target="_blank">GitHub</a>
          <a href="#">Whitepaper</a>
        </div>
        <div class="footer-col">
          <h4>Developers</h4>
          <a href="#demo">Quick Start</a>
          <a href="#">API Reference</a>
          <a href="#">Examples</a>
          <a href="#">Best Practices</a>
        </div>
        <div class="footer-col">
          <h4>Community</h4>
          <a href="#">Discord</a>
          <a href="#">Twitter</a>
          <a href="#">Blog</a>
          <a href="#">Newsletter</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>An open-source community project</span>
        <div class="footer-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="https://github.com/coinbase/x402" target="_blank">Contribute</a>
        </div>
      </div>
    </div>
  </footer>

  <script>
    // Filter functionality
    let currentFilter = 'all';

    function setFilter(filter) {
      currentFilter = filter;
      document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.filter === filter);
      });
      filterProjects();
    }

    function filterProjects() {
      const search = document.getElementById('searchInput').value.toLowerCase();
      const cards = document.querySelectorAll('.project-card');

      cards.forEach(card => {
        const category = card.dataset.category;
        const text = card.textContent.toLowerCase();
        const matchesFilter = currentFilter === 'all' || category === currentFilter;
        const matchesSearch = text.includes(search);
        card.style.display = matchesFilter && matchesSearch ? 'block' : 'none';
      });
    }

    // Code tabs
    const codeExamples = {
      client: \`<span class="keyword">import</span> { <span class="function">wrapFetch</span> } <span class="keyword">from</span> <span class="string">'x402-fetch'</span>;

<span class="comment">// Wrap fetch with automatic 402 handling</span>
<span class="keyword">const</span> fetch402 = <span class="function">wrapFetch</span>(fetch, {
  wallet: myWallet,
  onPayment: (amount) => <span class="function">console.log</span>(<span class="string">\\\`Paid \\\${amount}\\\`</span>)
});

<span class="comment">// Use like normal fetch - payments happen automatically</span>
<span class="keyword">const</span> response = <span class="keyword">await</span> <span class="function">fetch402</span>(<span class="string">'https://api.example.com/ai/generate'</span>, {
  method: <span class="string">'POST'</span>,
  body: <span class="function">JSON.stringify</span>({ prompt: <span class="string">'Hello world'</span> })
});

<span class="keyword">const</span> data = <span class="keyword">await</span> response.<span class="function">json</span>();\`,

      base: \`<span class="keyword">import</span> { <span class="function">paymentMiddleware</span> } <span class="keyword">from</span> <span class="string">'x402-express'</span>;

<span class="comment">// Accept USDC on Base with Coinbase Commerce</span>
app.<span class="function">use</span>(<span class="string">'/api/premium'</span>, <span class="function">paymentMiddleware</span>({
  price: <span class="number">0.01</span>,               <span class="comment">// $0.01 in USDC</span>
  network: <span class="string">'base'</span>,
  facilitator: <span class="string">'coinbase'</span>,
  recipient: <span class="string">'0x...'</span>         <span class="comment">// Your Base address</span>
}));

app.<span class="function">get</span>(<span class="string">'/api/premium/data'</span>, (req, res) => {
  res.<span class="function">json</span>({ data: <span class="string">'Premium content!'</span> });
});\`,

      solana: \`<span class="keyword">import</span> { <span class="function">x402Handler</span> } <span class="keyword">from</span> <span class="string">'x402-solana'</span>;

<span class="comment">// Accept SOL or USDC on Solana</span>
<span class="keyword">const</span> handler = <span class="function">x402Handler</span>({
  price: <span class="number">0.001</span>,              <span class="comment">// 0.001 SOL</span>
  token: <span class="string">'SOL'</span>,              <span class="comment">// or 'USDC'</span>
  recipient: <span class="string">'So1...'</span>,       <span class="comment">// Your Solana address</span>
  facilitator: <span class="string">'sphere'</span>
});

<span class="comment">// Sub-second finality, minimal fees</span>
<span class="keyword">export default</span> handler.<span class="function">wrap</span>(<span class="keyword">async</span> (req) => {
  <span class="keyword">return</span> { data: <span class="string">'Premium content!'</span> };
});\`,

      stacks: \`<span class="keyword">import</span> { <span class="function">x402Middleware</span> } <span class="keyword">from</span> <span class="string">'x402-stacks'</span>;

<span class="comment">// Accept sBTC on Stacks (Bitcoin L2)</span>
<span class="keyword">const</span> paywall = <span class="function">x402Middleware</span>({
  price: <span class="number">0.00001</span>,            <span class="comment">// ~$1 in sBTC</span>
  token: <span class="string">'sBTC'</span>,             <span class="comment">// or 'STX', 'USDCx'</span>
  recipient: <span class="string">'SP2...'</span>        <span class="comment">// Your Stacks address</span>
});

<span class="comment">// Bitcoin-grade security, ~3s finality</span>
<span class="keyword">export default</span> {
  <span class="keyword">async</span> <span class="function">fetch</span>(req) {
    <span class="keyword">if</span> (!<span class="keyword">await</span> paywall.<span class="function">verify</span>(req)) <span class="keyword">return</span> paywall.<span class="function">response</span>();
    <span class="keyword">return</span> <span class="function">Response.json</span>({ data: <span class="string">'Premium content!'</span> });
  }
};\`
    };

    function showCodeTab(tab) {
      document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
      event.target.classList.add('active');
      document.getElementById('codeBlock').innerHTML = codeExamples[tab];
    }

    function copyCode() {
      const code = document.getElementById('codeBlock').textContent;
      navigator.clipboard.writeText(code);
      const btn = document.querySelector('.copy-btn');
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy', 2000);
    }

    // Calculator
    function calculateRevenue() {
      const requests = parseFloat(document.getElementById('calcRequests').value) || 0;
      const price = parseFloat(document.getElementById('calcPrice').value) || 0;
      const conversion = parseFloat(document.getElementById('calcConversion').value) || 0;

      const dailyRevenue = requests * price * (conversion / 100);
      const monthlyRevenue = dailyRevenue * 30;

      document.getElementById('calcResult').textContent = '$' + monthlyRevenue.toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
    }

    // Initial calculation
    calculateRevenue();
  </script>
</body>
</html>`;
