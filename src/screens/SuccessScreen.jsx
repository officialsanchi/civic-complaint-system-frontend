import { styles } from "../styles/tokens";

export default function SuccessScreen({ onContinue }) {
  return (
    <div style={styles.page}>
      <div style={{ ...styles.wrap, maxWidth: 400 }}>
        <div style={styles.card}>
          <div style={styles.successCard}>
            <div style={styles.successIcon}>🎉</div>
            <h2 style={{ ...styles.cardTitle, textAlign: "center" }}>Account Created!</h2>
            <p style={{ ...styles.cardSub, textAlign: "center" }}>
              Welcome to CivicTrack. Your account is ready. You can now sign in and submit civic complaints.
            </p>
            <button
              style={styles.btnPrimary}
              onClick={onContinue}
            >
              Continue to Sign In →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}