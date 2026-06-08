import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .lp-root {
    font-family: 'DM Sans', sans-serif;
    background: #080f1e;
    color: #e8eaf0;
    min-height: 100vh;
    overflow-x: hidden;
    --amber: #f0a500;
    --amber-pale: rgba(240,165,0,0.12);
    --navy: #080f1e;
    --navy2: #0d1628;
    --navy3: #111d35;
    --border: rgba(255,255,255,0.07);
    --text: #e8eaf0;
    --muted: #8a95b0;
  }

  /* GRID OVERLAY */
  .lp-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
    z-index: 0;
  }

  /* NAV */
  .lp-nav {
    position: sticky; top: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px; height: 64px;
    background: rgba(8,15,30,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .lp-logo { display: flex; align-items: center; gap: 10px; }
  .lp-logo-mark {
    width: 34px; height: 34px;
    background: var(--amber);
    border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; line-height: 1;
  }
  .lp-logo-text {
    font-family: 'DM Serif Display', serif;
    font-size: 20px; letter-spacing: -0.02em;
    color: #fff;
  }
  .lp-nav-links { display: flex; align-items: center; gap: 8px; }
  .lp-nav-ghost {
    padding: 8px 18px; border-radius: 6px;
    background: transparent; border: 1px solid var(--border);
    color: var(--muted); font-size: 13px; font-weight: 500;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all .2s;
  }
  .lp-nav-ghost:hover { border-color: rgba(255,255,255,0.2); color: #fff; }
  .lp-nav-cta {
    padding: 8px 20px; border-radius: 6px;
    background: var(--amber); border: none;
    color: #080f1e; font-size: 13px; font-weight: 500;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all .2s;
  }
  .lp-nav-cta:hover { background: #ffb81c; transform: translateY(-1px); }

  /* HERO */
  .lp-hero {
    position: relative; z-index: 1;
    padding: 120px 48px 100px;
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 420px; gap: 80px; align-items: center;
  }
  .lp-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 11px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase;
    color: var(--amber); margin-bottom: 20px;
  }
  .lp-eyebrow::before {
    content: ''; width: 24px; height: 1px; background: var(--amber);
  }
  .lp-h1 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(44px, 5.5vw, 68px); line-height: 1.05;
    letter-spacing: -0.03em; color: #fff; margin-bottom: 24px;
  }
  .lp-h1 em { color: var(--amber); font-style: italic; }
  .lp-hero-p {
    font-size: 17px; line-height: 1.7; color: var(--muted);
    max-width: 480px; margin-bottom: 40px; font-weight: 300;
  }
  .lp-hero-btns { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .lp-btn-primary {
    padding: 14px 32px; border-radius: 7px;
    background: var(--amber); border: none;
    color: #080f1e; font-size: 15px; font-weight: 500;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all .2s; display: flex; align-items: center; gap: 8px;
  }
  .lp-btn-primary:hover { background: #ffb81c; transform: translateY(-2px); box-shadow: 0 12px 32px rgba(240,165,0,0.25); }
  .lp-btn-ghost {
    padding: 14px 28px; border-radius: 7px;
    background: transparent; border: 1px solid var(--border);
    color: var(--muted); font-size: 15px; font-weight: 400;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all .2s;
  }
  .lp-btn-ghost:hover { border-color: rgba(255,255,255,0.25); color: #fff; }

  /* HERO STATS */
  .lp-hero-stats {
    display: flex; gap: 32px; margin-top: 48px; padding-top: 40px;
    border-top: 1px solid var(--border);
  }
  .lp-stat-n {
    font-family: 'DM Serif Display', serif;
    font-size: 32px; color: #fff; line-height: 1;
  }
  .lp-stat-l { font-size: 12px; color: var(--muted); margin-top: 4px; }

  /* HERO CARD */
  .lp-hero-card {
    background: var(--navy2);
    border: 1px solid var(--border);
    border-radius: 16px; padding: 28px;
    position: relative; overflow: hidden;
  }
  .lp-hero-card::before {
    content: ''; position: absolute;
    top: 0; right: 0; width: 180px; height: 180px;
    background: radial-gradient(circle, rgba(240,165,0,0.08) 0%, transparent 70%);
    pointer-events: none;
  }
  .lp-card-header {
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 20px;
  }
  .lp-card-dot {
    width: 8px; height: 8px; border-radius: 50%;
  }
  .lp-complaint-item {
    background: var(--navy3); border: 1px solid var(--border);
    border-radius: 10px; padding: 14px 16px; margin-bottom: 10px;
    transition: border-color .2s;
  }
  .lp-complaint-item:hover { border-color: rgba(240,165,0,0.3); }
  .lp-ci-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
  .lp-ci-title { font-size: 13px; font-weight: 500; color: #fff; line-height: 1.4; }
  .lp-ci-badge {
    font-size: 10px; font-weight: 500; padding: 2px 8px; border-radius: 20px;
    white-space: nowrap; flex-shrink: 0;
  }
  .badge-progress { background: rgba(59,130,246,0.15); color: #60a5fa; }
  .badge-pending { background: rgba(240,165,0,0.12); color: var(--amber); }
  .badge-resolved { background: rgba(34,197,94,0.12); color: #4ade80; }
  .lp-ci-meta { font-size: 11px; color: var(--muted); display: flex; gap: 10px; }
  .lp-upvotes { font-size: 11px; color: var(--muted); display: flex; align-items: center; gap: 4px; margin-top: 6px; }

  /* FEATURES */
  .lp-features {
    position: relative; z-index: 1;
    padding: 100px 48px;
    max-width: 1100px; margin: 0 auto;
  }
  .lp-section-label {
    font-size: 11px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase;
    color: var(--amber); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;
  }
  .lp-section-label::before { content: ''; width: 24px; height: 1px; background: var(--amber); }
  .lp-h2 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(32px, 3.5vw, 48px); line-height: 1.1;
    letter-spacing: -0.025em; color: #fff; margin-bottom: 16px;
  }
  .lp-section-p { font-size: 16px; color: var(--muted); max-width: 480px; line-height: 1.7; margin-bottom: 60px; font-weight: 300; }
  .lp-feature-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; }
  .lp-feature-cell {
    background: var(--navy); padding: 40px;
    transition: background .2s;
    position: relative; overflow: hidden;
  }
  .lp-feature-cell:hover { background: var(--navy2); }
  .lp-feature-cell:hover .lp-feat-icon { background: var(--amber); color: #080f1e; }
  .lp-feat-icon {
    width: 44px; height: 44px; border-radius: 10px;
    background: var(--amber-pale); color: var(--amber);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; margin-bottom: 20px;
    transition: all .2s;
  }
  .lp-feat-title { font-size: 17px; font-weight: 500; color: #fff; margin-bottom: 10px; }
  .lp-feat-body { font-size: 14px; color: var(--muted); line-height: 1.7; font-weight: 300; }

  /* HOW IT WORKS */
  .lp-how {
    position: relative; z-index: 1;
    padding: 100px 48px;
    background: var(--navy2);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .lp-how-inner { max-width: 1100px; margin: 0 auto; }
  .lp-steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0; position: relative; margin-top: 60px; }
  .lp-steps::before {
    content: ''; position: absolute;
    top: 22px; left: 10%; right: 10%; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border) 20%, var(--border) 80%, transparent);
    z-index: 0;
  }
  .lp-step { text-align: center; position: relative; z-index: 1; padding: 0 12px; }
  .lp-step-num {
    width: 44px; height: 44px; border-radius: 50%;
    background: var(--navy); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 500; color: var(--muted);
    margin: 0 auto 16px;
    transition: all .2s;
  }
  .lp-step.active .lp-step-num {
    background: var(--amber); border-color: var(--amber);
    color: #080f1e; font-weight: 600;
  }
  .lp-step-title { font-size: 13px; font-weight: 500; color: #fff; margin-bottom: 6px; }
  .lp-step-sub { font-size: 12px; color: var(--muted); line-height: 1.5; }
  .lp-step-arrow {
    position: absolute; top: 13px; right: -8px;
    font-size: 14px; color: var(--border); z-index: 2;
  }

  /* CTA */
  .lp-cta {
    position: relative; z-index: 1;
    padding: 120px 48px;
    max-width: 1100px; margin: 0 auto;
    text-align: center;
  }
  .lp-cta-inner {
    background: var(--navy2);
    border: 1px solid var(--border);
    border-radius: 24px; padding: 80px 48px;
    position: relative; overflow: hidden;
  }
  .lp-cta-inner::before {
    content: ''; position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 50% 0%, rgba(240,165,0,0.06) 0%, transparent 65%);
    pointer-events: none;
  }
  .lp-cta-inner::after {
    content: ''; position: absolute;
    top: -1px; left: 20%; right: 20%; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(240,165,0,0.5), transparent);
  }
  .lp-cta-h2 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(32px, 4vw, 52px); line-height: 1.1;
    letter-spacing: -0.025em; color: #fff; margin-bottom: 16px;
  }
  .lp-cta-p { font-size: 16px; color: var(--muted); max-width: 400px; margin: 0 auto 40px; line-height: 1.7; font-weight: 300; }
  .lp-cta-btns { display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap; }

  /* FOOTER */
  .lp-footer {
    position: relative; z-index: 1;
    border-top: 1px solid var(--border);
    padding: 28px 48px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .lp-footer-brand { font-family: 'DM Serif Display', serif; font-size: 15px; color: var(--muted); }
  .lp-footer-note { font-size: 12px; color: var(--muted); opacity: .6; }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .anim { animation: fadeUp .6s ease both; }
  .anim-d1 { animation-delay: .1s; }
  .anim-d2 { animation-delay: .2s; }
  .anim-d3 { animation-delay: .3s; }
  .anim-d4 { animation-delay: .4s; }
  .anim-d5 { animation-delay: .5s; }

  @media (max-width: 900px) {
    .lp-hero { grid-template-columns: 1fr; gap: 48px; padding: 72px 24px 60px; }
    .lp-hero-card { display: none; }
    .lp-features, .lp-how-inner, .lp-cta { padding-left: 24px; padding-right: 24px; }
    .lp-feature-grid { grid-template-columns: 1fr; }
    .lp-steps { grid-template-columns: 1fr; gap: 24px; }
    .lp-steps::before { display: none; }
    .lp-step-arrow { display: none; }
    .lp-nav { padding: 0 24px; }
    .lp-footer { padding: 24px; flex-direction: column; gap: 8px; text-align: center; }
    .lp-hero-stats { gap: 24px; }
  }
`;

const features = [
  {
    icon: "📝",
    title: "Submit Complaints",
    body: "Report potholes, broken streetlights, waste, water leaks, and more in under a minute. Attach photos and pin the exact location.",
  },
  {
    icon: "📍",
    title: "Real-Time Tracking",
    body: "Watch your complaint move from Pending → In Progress → Resolved. Get a transparent timeline of every action taken.",
  },
  {
    icon: "🔔",
    title: "Instant Notifications",
    body: "Push and email alerts the moment your complaint status changes. No more wondering if anyone read your report.",
  },
  {
    icon: "🏛️",
    title: "Civic Accountability",
    body: "Upvote issues your neighbours care about. High-upvote complaints get prioritised. Data drives government action.",
  },
];

const steps = [
  { num: "01", title: "Create Account", sub: "Sign up free in 30 seconds" },
  { num: "02", title: "Submit Issue", sub: "Describe, locate, and attach photos" },
  { num: "03", title: "Review", sub: "Admin assigns to the right agency" },
  { num: "04", title: "Track", sub: "Follow live status updates" },
  { num: "05", title: "Resolution", sub: "Issue fixed, you're notified" },
];

const previewComplaints = [
  { title: "Pothole on Broad St causing accidents", cat: "Road", badge: "badge-progress", badgeText: "In Progress", loc: "Eti-Osa LGA", up: 42 },
  { title: "Overflowing waste dump at Alaba market", cat: "Waste", badge: "badge-pending", badgeText: "Pending", loc: "Ojo LGA", up: 28 },
  { title: "No electricity in Surulere for 5 days", cat: "Electricity", badge: "badge-resolved", badgeText: "Resolved", loc: "Surulere", up: 67 },
];

export default function LandingPage({ onLogin, onRegister }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveStep(s => (s + 1) % steps.length), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="lp-root">

        {/* NAV */}
        <nav className="lp-nav">
          <div className="lp-logo">
            <div className="lp-logo-mark">🏛</div>
            <span className="lp-logo-text">CivicTrack</span>
          </div>
          <div className="lp-nav-links">
            <button className="lp-nav-ghost" onClick={onLogin}>Sign In</button>
            <button className="lp-nav-cta" onClick={onRegister}>Get Started</button>
          </div>
        </nav>

        {/* HERO */}
        <section className="lp-hero">
          <div>
            <div className="lp-eyebrow anim">Nigeria's Civic Platform</div>
            <h1 className="lp-h1 anim anim-d1">
              Your voice.<br />
              <em>Their action.</em>
            </h1>
            <p className="lp-hero-p anim anim-d2">
              Report community issues directly to local government agencies.
              Track every update until it's resolved — no more silence.
            </p>
            <div className="lp-hero-btns anim anim-d3">
              <button className="lp-btn-primary" onClick={onRegister}>
                Get Started Free →
              </button>
              <button className="lp-btn-ghost" onClick={onLogin}>
                Sign In
              </button>
            </div>
            <div className="lp-hero-stats anim anim-d4">
              <div>
                <div className="lp-stat-n">2,400+</div>
                <div className="lp-stat-l">Complaints filed</div>
              </div>
              <div>
                <div className="lp-stat-n">68%</div>
                <div className="lp-stat-l">Resolution rate</div>
              </div>
              <div>
                <div className="lp-stat-n">14 LGAs</div>
                <div className="lp-stat-l">Covered in Lagos</div>
              </div>
            </div>
          </div>

          {/* PREVIEW CARD */}
          <div className="lp-hero-card anim anim-d3">
            <div className="lp-card-header">
              <div className="lp-card-dot" style={{ background: "#ff5f57" }}></div>
              <div className="lp-card-dot" style={{ background: "#febc2e" }}></div>
              <div className="lp-card-dot" style={{ background: "#28c840" }}></div>
              <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 8 }}>Recent Complaints</span>
            </div>
            {previewComplaints.map((c, i) => (
              <div className="lp-complaint-item" key={i}>
                <div className="lp-ci-top">
                  <div className="lp-ci-title">{c.title}</div>
                  <span className={`lp-ci-badge ${c.badge}`}>{c.badgeText}</span>
                </div>
                <div className="lp-ci-meta">
                  <span>{c.cat}</span>
                  <span>{c.loc}</span>
                </div>
                <div className="lp-upvotes">
                  <span style={{ color: "var(--amber)" }}>▲</span> {c.up} upvotes
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="lp-features">
          <div className="lp-section-label">Why CivicTrack</div>
          <h2 className="lp-h2">Built for citizens.<br />Powered by data.</h2>
          <p className="lp-section-p">
            Every feature is designed to close the gap between citizens
            and the agencies responsible for their community.
          </p>
          <div className="lp-feature-grid">
            {features.map((f, i) => (
              <div className="lp-feature-cell" key={i}>
                <div className="lp-feat-icon">{f.icon}</div>
                <div className="lp-feat-title">{f.title}</div>
                <div className="lp-feat-body">{f.body}</div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <div className="lp-how">
          <div className="lp-how-inner">
            <div className="lp-section-label">How It Works</div>
            <h2 className="lp-h2">Five steps from report to resolved.</h2>
            <div className="lp-steps">
              {steps.map((s, i) => (
                <div className={`lp-step ${i === activeStep ? "active" : ""}`} key={i}>
                  <div className="lp-step-num">{s.num}</div>
                  <div className="lp-step-title">{s.title}</div>
                  <div className="lp-step-sub">{s.sub}</div>
                  {i < steps.length - 1 && <span className="lp-step-arrow">›</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <section className="lp-cta">
          <div className="lp-cta-inner">
            <div className="lp-section-label" style={{ justifyContent: "center" }}>Join Today</div>
            <h2 className="lp-cta-h2">
              Ready to hold your<br />government accountable?
            </h2>
            <p className="lp-cta-p">
              Join thousands of Lagos citizens who are actively making
              their communities better — one complaint at a time.
            </p>
            <div className="lp-cta-btns">
              <button className="lp-btn-primary" onClick={onRegister}>
                Create Free Account →
              </button>
              <button className="lp-btn-ghost" onClick={onLogin}>
                Sign In Instead
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="lp-footer">
          <div className="lp-footer-brand">CivicTrack</div>
          <div className="lp-footer-note">© 2025 · Making civic accountability the norm.</div>
        </footer>

      </div>
    </>
  );
}