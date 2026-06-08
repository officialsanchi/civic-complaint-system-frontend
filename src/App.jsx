import { useState } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import LandingPage from "./screens/LandingPage";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import UserDashboard from "./screens/UserDashboard";
import NewComplaintScreen from "./screens/NewComplaintScreen";
import AdminDashboard from "./screens/AdminDashboard";

export default function App() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const handleLogin = (userData) => {
    setCurrentUser(userData);

    if (userData.role === "ADMIN") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    setCurrentUser(null);

    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0f4f8",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <LandingPage
              onLogin={() => navigate("/login")}
              onRegister={() => navigate("/register")}
            />
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={
            <LoginScreen
              onLogin={handleLogin}
              onRegister={() => navigate("/register")}
            />
          }
        />

        {/* Register */}
        <Route
          path="/register"
          element={
            <RegisterScreen
              onBack={() => navigate("/login")}
            />
          }
        />

        {/* User Dashboard */}
        <Route
          path="/dashboard"
          element={
            currentUser ? (
              <UserDashboard
                user={currentUser}
                onLogout={handleLogout}
                onNew={() =>
                  navigate("/new-complaint")
                }
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Create Complaint */}
        <Route
          path="/new-complaint"
          element={
            currentUser ? (
              <NewComplaintScreen
                user={currentUser}
                onBack={() =>
                  navigate("/dashboard")
                }
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            currentUser?.role === "ADMIN" ? (
              <AdminDashboard
                user={currentUser}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </div>
  );
}