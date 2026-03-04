import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Network, GraduationCap, Lightbulb, Users } from "lucide-react";
import useAuth from "../hooks/useAuth";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper animate-fade-in">

        {/* Left branding panel */}
        <div className="login-brand">
          <div className="login-brand-logo">Renkei</div>
          <div className="login-brand-tagline">Innovation Intelligence</div>

          <h2>Connect. Collaborate. Innovate.</h2>
          <p>
            AI-powered campus innovation platform connecting students,
            alumni, mentors, and investors through intelligent matchmaking
            and analytics.
          </p>

          <div className="login-brand-features">
            <div className="login-brand-feature">
              <div className="login-brand-feature-icon">
                <Network size={16} />
              </div>
              <span>Graph-powered innovation network</span>
            </div>
            <div className="login-brand-feature">
              <div className="login-brand-feature-icon">
                <GraduationCap size={16} />
              </div>
              <span>Smart student-mentor matching</span>
            </div>
            <div className="login-brand-feature">
              <div className="login-brand-feature-icon">
                <Lightbulb size={16} />
              </div>
              <span>AI-driven startup recommendations</span>
            </div>
            <div className="login-brand-feature">
              <div className="login-brand-feature-icon">
                <Users size={16} />
              </div>
              <span>Campus-wide collaboration engine</span>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="login-form-panel">
          <div className="login-form-header">
            <h2>Welcome back</h2>
            <p>Sign in to access your innovation dashboard</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="login-footer">
            {"Don't have an account? "}
            <Link to="/register">Create one</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
