import { C } from "../styles/colors";
import { styles } from "../styles/styles";

export default function StrengthMeter({ password }) {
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
        <div
          style={{
            ...styles.strengthFill,
            width: c.w,
            background: c.bg,
          }}
        />
      </div>
      {c.text && (
        <div style={{ ...styles.strengthLabel, color: c.bg }}>
          {c.text}
        </div>
      )}
    </div>
  );
}