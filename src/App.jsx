import { useEffect, useRef, useState } from "react";
import "./App.css";

// --- Fluid Blob SVG Component ---
function FluidCore() {
  const blobRef = useRef(null);
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const animFrameRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const blob = blobRef.current;
    if (!blob) return;

    const animate = () => {
      timeRef.current += 0.008;
      const t = timeRef.current;

      // Generate morphing path points for a smooth organic blob
      const cx = 200, cy = 200, baseR = 110;
      const points = 8;
      const coords = [];

      for (let i = 0; i < points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const tension = hovered ? 0.08 : 0.18;
        const noise =
          Math.sin(t * 1.3 + i * 1.2) * tension * baseR +
          Math.cos(t * 0.9 + i * 2.1) * tension * 0.5 * baseR;
        const r = baseR + noise;
        coords.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
      }

      // Build smooth cubic bezier path
      let d = `M ${coords[0][0]},${coords[0][1]}`;
      for (let i = 0; i < coords.length; i++) {
        const curr = coords[i];
        const next = coords[(i + 1) % coords.length];
        const mx = (curr[0] + next[0]) / 2;
        const my = (curr[1] + next[1]) / 2;
        d += ` Q ${curr[0]},${curr[1]} ${mx},${my}`;
      }
      d += " Z";

      blob.setAttribute("d", d);
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [hovered]);

  return (
    <div
      className={`blob-container ${hovered ? "blob-hovered" : ""}`}
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        viewBox="0 0 400 400"
        xmlns="http://www.w3.org/2000/svg"
        className="blob-svg"
      >
        <defs>
          <radialGradient id="blobGrad" cx="40%" cy="38%" r="62%">
            <stop
              offset="0%"
              stopColor={hovered ? "#a78bfa" : "#7dd3fc"}
              style={{ transition: "stop-color 1.2s ease" }}
            />
            <stop
              offset="55%"
              stopColor={hovered ? "#7c3aed" : "#3b82f6"}
              style={{ transition: "stop-color 1.2s ease" }}
            />
            <stop
              offset="100%"
              stopColor={hovered ? "#4c1d95" : "#1e3a5f"}
              style={{ transition: "stop-color 1.2s ease" }}
            />
          </radialGradient>
          <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={hovered ? "#7c3aed" : "#3b82f6"}
              stopOpacity="0.35"
              style={{ transition: "stop-color 1.2s ease" }}
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <filter id="blobBlur">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* Outer glow */}
        <circle cx="200" cy="200" r="155" fill="url(#glowGrad)" />

        {/* Main blob */}
        <path ref={blobRef} fill="url(#blobGrad)" opacity="0.95" />

        {/* Inner shimmer */}
        <ellipse
          cx="168"
          cy="158"
          rx="38"
          ry="22"
          fill="white"
          opacity="0.07"
          transform="rotate(-25 168 158)"
        />
      </svg>

      <div className="blob-label">
        <span className="blob-state">{hovered ? "focused" : "balanced"}</span>
      </div>
    </div>
  );
}

// --- Trio Card Component ---
function TrioCard({ title, subtitle, description, icon, delay }) {
  return (
    <div className="trio-card" style={{ animationDelay: `${delay}s` }}>
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <p className="card-subtitle">{subtitle}</p>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
      </div>
      <div className="card-glow" />
    </div>
  );
}

// --- Waitlist Modal ---
function WaitlistModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        {!submitted ? (
          <>
            <p className="modal-eyebrow">Early Access</p>
            <h2 className="modal-title">Join the Equi Waitlist</h2>
            <p className="modal-desc">
              Be among the first to experience a new kind of energy management.
              No noise. Just equilibrium.
            </p>
            <form className="modal-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="modal-input"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="modal-submit">
                Reserve My Spot
              </button>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <div className="success-icon">◎</div>
            <h2 className="modal-title">You're in.</h2>
            <p className="modal-desc">
              We'll reach out when Equi is ready for you.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main App ---
export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app">
      {/* Grain overlay */}
      <div className="grain" />

      {/* Nav */}
      <nav className="nav">
        <span className="nav-logo">equi</span>
        <button className="nav-waitlist" onClick={() => setShowModal(true)}>
          Early Access
        </button>
      </nav>

      {/* Hero */}
      <main className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow">Biological State Management</p>
          <h1 className="hero-title">
            Your energy,<br />
            <em>in equilibrium.</em>
          </h1>
          <p className="hero-sub">
            Equi doesn't track habits. It reads your nervous system and adapts
            your day — so you perform without burning out.
          </p>
        </div>

        <FluidCore />

        <div className="hero-cta">
          <button className="cta-btn" onClick={() => setShowModal(true)}>
            Join the Waitlist
          </button>
          <span className="cta-hint">Free early access · No credit card</span>
        </div>
      </main>

      {/* Trio */}
      <section className="trio">
        <p className="trio-eyebrow">The Equilibrium System</p>
        <div className="trio-grid">
          <TrioCard
            title="Stillness"
            subtitle="CNS Reset"
            icon="◌"
            description="NSDR protocols and breathing cues that reset your central nervous system — not just a timer for meditation."
            delay={0.1}
          />
          <TrioCard
            title="Fuel"
            subtitle="Cognitive Energy"
            icon="◈"
            description="Understand how your meals shape focus windows and energy dips — not calories, but cognitive clarity."
            delay={0.25}
          />
          <TrioCard
            title="Motion"
            subtitle="Biological Anchor"
            icon="◎"
            description="The minimum effective dose of movement to stabilize mood, sharpen attention, and sustain physical health."
            delay={0.4}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span className="footer-logo">equi</span>
        <span className="footer-line">Equilibrium over optimization.</span>
      </footer>

      {/* Modal */}
      {showModal && <WaitlistModal onClose={() => setShowModal(false)} />}
    </div>
  );
}