import { useState } from "react";
import { C, styles } from "../styles/tokens";
import { useToast } from "../hooks/useToast";
import { Field } from "../components/FormElements";

const API_BASE_URL = "http://localhost:8080/api/auth";

export default function LoginScreen({ onLogin, onRegister }) {
  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const toast = useToast();

  const handleLoginSubmit = async () => {
    if (!email || !pass) {
      toast.show("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password: pass,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.show(data.message || "Invalid credentials");
        return;
      }

      localStorage.setItem("token", data.token);

      if (data.refreshToken) {
        localStorage.setItem("refreshToken", data.refreshToken);
      }

      localStorage.setItem("user", JSON.stringify(data));

      toast.show("Login successful");

      onLogin(data);
    } catch (error) {
      toast.show("Unable to connect to server");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async () => {
    if (!resetEmail) {
      toast.show("Please enter your email address");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: resetEmail,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.show(data.message || "Request failed");
        return;
      }

      toast.show(
        data.message || "Password reset link sent successfully"
      );

      setView("login");
      setResetEmail("");
    } catch (error) {
      toast.show("Unable to connect to server");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrap}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>🏛️</div>
          <h1 style={styles.brandTitle}>CivicTrack</h1>
          <p style={styles.brandSub}>
            Civic Complaint Management System
          </p>
        </div>

        <div style={styles.card}>
          {view === "login" ? (
            <>
              <h2 style={styles.cardTitle}>Welcome Back</h2>

              <p style={styles.cardSub}>
                Sign in to manage your complaints
              </p>

              <Field
                label="Email Address"
                icon="✉️"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Field
                label="Password"
                icon="🔒"
                type="password"
                placeholder="••••••••"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />

              <div style={styles.forgotRow}>
                <button
                  style={styles.forgotLink}
                  onClick={() => setView("forgot")}
                >
                  Forgot password?
                </button>
              </div>

              <button
                style={styles.btnPrimary}
                disabled={loading}
                onClick={handleLoginSubmit}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>

              <p style={styles.switchText}>
                Don't have an account?{" "}
                <button
                  style={styles.switchBtn}
                  onClick={onRegister}
                >
                  Create one here
                </button>
              </p>
            </>
          ) : (
            <>
              <button
                style={styles.backBtn}
                onClick={() => setView("login")}
              >
                ← Back to sign in
              </button>

              <h2 style={styles.cardTitle}>Reset Password</h2>

              <p style={styles.cardSub}>
                Enter your registered email address.
              </p>

              <Field
                label="Email Address"
                icon="✉️"
                type="email"
                placeholder="you@example.com"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />

              <button
                style={{
                  ...styles.btnPrimary,
                  marginTop: 10,
                }}
                disabled={loading}
                onClick={handleResetSubmit}
              >
                {loading
                  ? "Sending..."
                  : "Send Password Reset Link"}
              </button>
            </>
          )}
        </div>

        {toast.visible && (
          <div
            style={{
              marginTop: 16,
              background: C.slate900,
              color: C.white,
              padding: "12px 20px",
              borderRadius: 10,
              textAlign: "center",
              fontSize: 13.5,
              fontWeight: 500,
            }}
          >
            {toast.msg}
          </div>
        )}
      </div>
    </div>
  );
}