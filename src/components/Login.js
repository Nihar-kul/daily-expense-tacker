import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
      const success = onLogin(formData);
      if (success) {
        navigate("/landing");
      } else {
        setError("Invalid credentials. Please try again.");
      }
      setIsLoading(false);
    }, 1000);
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
        padding: "0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gradient Animation */}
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

      <div
        style={{
          background: "rgba(255,255,255,0.13)",
          border: "1.5px solid rgba(255,255,255,0.18)",
          borderRadius: "24px",
          boxShadow: "0 8px 32px 0 rgba(102, 126, 234, 0.18)",
          backdropFilter: "blur(18px)",
          padding: "48px 36px",
          width: "100%",
          maxWidth: "400px",
          position: "relative",
          zIndex: 1,
          color: "white",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1
            style={{
              color: "white",
              fontSize: "2rem",
              fontWeight: 800,
              marginBottom: "8px",
            }}
          >
            Welcome Back
          </h1>
          <p style={{ color: "#b3baff", fontSize: "16px", margin: 0 }}>
            Sign in to your expense tracker account
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Fixed Email Input Section */}
          <div style={{ marginBottom: "4px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: "6px", // Adjusted spacing
                color: "#b3baff",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px 16px", // Adjusted padding
                borderRadius: "12px",
                border: "2px solid #b3baff",
                fontSize: "16px",
                background: "rgba(255,255,255,0.18)",
                color: "white",
                boxSizing: "border-box",
                outline: "none",
              }}
              placeholder="Enter your email"
            />
          </div>

          {/* Password Section (unchanged) */}
          <div>
            <label
              htmlFor="password"
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#b3baff",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "12px",
                border: "2px solid #b3baff",
                fontSize: "16px",
                background: "rgba(255,255,255,0.18)",
                color: "white",
                boxSizing: "border-box",
                outline: "none",
              }}
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <div
              style={{
                padding: "12px",
                borderRadius: "8px",
                backgroundColor: "rgba(255, 107, 107, 0.15)",
                color: "#ff6b6b",
                fontSize: "14px",
                textAlign: "center",
                border: "1.5px solid #ff6b6b",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              fontSize: "16px",
              fontWeight: 600,
              cursor: isLoading ? "not-allowed" : "pointer",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div
          style={{
            marginTop: "24px",
            textAlign: "center",
            color: "#b3baff",
            fontSize: "14px",
          }}
        >
          <p style={{ margin: 0, marginBottom: "8px" }}>
            Demo: Use any email and password to login
          </p>
          <Link
            to="/signup"
            style={{
              background: "none",
              border: "none",
              color: "white",
              textDecoration: "underline",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Don't have an account? Sign up here
          </Link>
        </div>
      </div>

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
