import { useState } from "react";
import { C, styles } from "../styles/tokens";
import { useToast } from "../hooks/useToast";
import { Field, StrengthMeter } from "../components/FormElements";

export default function RegisterScreen({ onBack, onRegister }) {
  const [form, setForm] = useState({
    firstName: "", lastName: "", otherName: "",
    username: "", email: "", phone: "", password: "", terms: false,
  });
  const toast = useToast();

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const filledCount = [form.firstName, form.lastName, form.email, form.password]
    .filter(v => v.trim().length > 0).length;

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName || !form.username || !form.email || !form.password) {
      toast.show("⚠️ Please fill in all required fields"); return;
    }
    if (!form.email.includes("@")) { toast.show("⚠️ Enter a valid email"); return; }
    if (form.password.length < 8) { toast.show("⚠️ Password must be at least 8 characters"); return; }
    if (!form.terms) { toast.show("⚠️ Please accept the terms to continue"); return; }
    onRegister(form);
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrap}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>🏛️</div>
          <h1 style={styles.brandTitle}>CivicTrack</h1>
          <p style={styles.brandSub}>Lagos State Complaint Management</p>
        </div>

        <div style={styles.card}>
          <button style={styles.backBtn} onClick={onBack}>← Back to sign in</button>

          <h2 style={styles.cardTitle}>Create your account</h2>
          <p style={styles.cardSub}>Join thousands of Lagos residents making a difference</p>

          {/* Progress bar */}
          <div style={styles.progressWrap}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} style={{
                ...styles.progressStep,
                background: i <= filledCount ? C.navyLight : C.slate200,
              }} />
            ))}
          </div>

          <div style={styles.row2}>
            <Field label="First Name *" icon="👤" placeholder="Ngozi"
              value={form.firstName} onChange={e => set("firstName", e.target.value)} />
            <Field label="Last Name *" icon="👤" placeholder="Adeyemi"
              value={form.lastName} onChange={e => set("lastName", e.target.value)} />
          </div>

          <Field label="Other Name" icon="👤" placeholder="Grace (optional)"
            value={form.otherName} onChange={e => set("otherName", e.target.value)} />

          <Field label="Username *" icon="🪪" placeholder="ngozi_adeyemi"
            value={form.username} onChange={e => set("username", e.target.value)} />

          <Field label="Email Address *" icon="✉️" type="email" placeholder="you@example.com"
            value={form.email} onChange={e => set("email", e.target.value)} />

          <Field label="Phone Number" icon="📱" type="tel" placeholder="+2348012345678"
            value={form.phone} onChange={e => set("phone", e.target.value)} />

          <Field
            label="Password *" icon="🔒" type="password"
            placeholder="Min. 8 characters"
            value={form.password} onChange={e => set("password", e.target.value)}
            extra={form.password.length > 0 && <StrengthMeter password={form.password} />}
          />

          <div style={styles.checkRow}>
            <input type="checkbox" id="terms" checked={form.terms}
              onChange={e => set("terms", e.target.checked)}
              style={{ marginTop: 2, accentColor: C.navyLight, cursor: "pointer" }} />
            <label htmlFor="terms" style={styles.checkLabel}>
              I agree to the{" "}
              <a href="#" style={{ color: C.navyLight, fontWeight: 600 }}>Terms of Service</a>
              {" "}and{" "}
              <a href="#" style={{ color: C.navyLight, fontWeight: 600 }}>Privacy Policy</a>
            </label>
          </div>

          <button
            style={{ ...styles.btnPrimary, marginTop: 22 }}
            onClick={handleSubmit}
            onMouseEnter={e => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 8px 24px rgba(15,42,82,0.42)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 16px rgba(15,42,82,0.32)"; }}
          >
            Create Account →
          </button>

          <p style={styles.switchText}>
            Already have an account?{" "}
            <button style={styles.switchBtn} onClick={onBack}>Sign in</button>
          </p>
        </div>

        {toast.visible && (
          <div style={{
            marginTop: 16, background: C.slate900, color: C.white,
            padding: "12px 20px", borderRadius: 10, textAlign: "center",
            fontSize: 13.5, fontWeight: 500,
          }}>{toast.msg}</div>
        )}
      </div>
    </div>
  );
}