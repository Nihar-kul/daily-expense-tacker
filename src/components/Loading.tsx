import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginCredentials } from "../types";

interface LoginProps {
  onLogin: (credentials: LoginCredentials) => boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    setTimeout(() => {
      const success = onLogin(credentials);
      if (success) navigate("/landing");
      else setError("Invalid credentials. Please try again.");
      setIsLoading(false);
    }, 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top-right Sign Up Button */}
      <button className="login-signup-btn" onClick={() => navigate("/signup")}>
        Sign Up
      </button>
      {/* Animated Background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)",
          animation: "pulse 4s ease-in-out infinite",
          zIndex: 0,
        }}
      />
      {/* Login Card */}
      <div className="login-card">
        {/* Logo/Icon */}
        <div className="login-logo">💸</div>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">
            Sign in to your expense tracker account
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          <div>
            <label htmlFor="email" className="login-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              required
              autoComplete="off"
              className="login-input"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="login-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              required
              autoComplete="off"
              className="login-input"
              placeholder="Enter your password"
            />
          </div>
          {error && <div className="login-error">{error}</div>}
          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        <div className="login-demo">
          <p style={{ margin: 0, marginBottom: "8px" }}>
            Demo: Use any email and password to login
          </p>
        </div>
      </div>
      {/* CSS for Gradient Animation */}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 0.9; }
            100% { opacity: 0.6; }
          }
        `}
      </style>
    </div>
  );
};

export default Login;
