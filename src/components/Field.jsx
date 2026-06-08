import { useState } from "react";
import { styles } from "../styles/styles";
import { C } from "../styles/colors";

export default function Field({
  label,
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  extra,
}) {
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
        />

        {isPass && (
          <button
            style={styles.toggleBtn}
            onClick={() => setShow((s) => !s)}
            type="button"
          >
            {show ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {extra}
    </div>
  );
}