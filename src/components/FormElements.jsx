import { useState } from "react";
import { C, styles } from "../styles/tokens";

export function Field({ label, icon, type = "text", placeholder, value, onChange, extra }) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  const actualType = isPass && show ? "text" : type;

  return (
    <div style={styles.fieldWrap}>
      {label && <label style={styles.fieldLabel}>{label}</label>}
      <div style={styles.inputWrap}>
        <span style={styles.inputIcon}>{icon}</span>
        <input
          type={actualType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={styles.input}
          onFocus={e => {
            e.target.style.borderColor = C.navyLight;
            e.target.style.background = C.white;
            e.target.style.boxShadow = `0 0 0 3px rgba(26,60,110,0.1)`;
          }}
          onBlur={e => {
            e.target.style.borderColor = C.slate200;
            e.target.style.background = C.slate50;
            e.target.style.boxShadow = "none";
          }}
        />
        {isPass && (
          <button style={styles.toggleBtn} onClick={() => setShow(s => !s)} type="button" tabIndex={-1}>
            {show ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {extra}
    </div>
  );
}

export function StrengthMeter({ password }) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const configs = [
    { w: "0%", bg: C.slate200, text: "" },
    { w: "25%", bg: C.red, text: "Weak" },
    { w: "50%", bg: C.gold, text: "Fair" },
    { w: "75%", bg: C.blue, text: "Good" },
    { w: "100%", bg: C.green, text: "Strong ✓" },
  ];

  const c = configs[score];

  return (
    <div>
      <div style={styles.strengthBar}>
        <div style={{ ...styles.strengthFill, width: c.w, background: c.bg }} />
      </div>
      {c.text && <div style={{ ...styles.strengthLabel, color: c.bg }}>{c.text}</div>}
    </div>
  );
}