import React, { useState } from "react";
import { registerUser } from "../api/auth";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    full_name: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setError("Registration failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-wrapper animate-fade-in">

        {/* Left branding panel */}
        <div className="register-brand">
          <div className="register-brand-logo">Renkei</div>
          <div className="register-brand-tagline">Innovation Intelligence</div>

          <h2>Join the Innovation Ecosystem</h2>
          <p>
            Be part of an AI-powered network that connects brilliant minds
            across campuses, industries, and startups.
          </p>

          <div className="register-stats">
            <div className="register-stat">
              <div className="register-stat-value">500+</div>
              <div className="register-stat-label">Active Innovators</div>
            </div>
            <div className="register-stat">
              <div className="register-stat-value">120+</div>
              <div className="register-stat-label">Expert Mentors</div>
            </div>
            <div className="register-stat">
              <div className="register-stat-value">80+</div>
              <div className="register-stat-label">Startups Launched</div>
            </div>
            <div className="register-stat">
              <div className="register-stat-value">95%</div>
              <div className="register-stat-label">Match Accuracy</div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="register-form-panel">
          <div className="register-form-header">
            <h2>Create your account</h2>
            <p>Get started with Renkei in under a minute</p>
          </div>

          {error && <div className="register-error">{error}</div>}

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="register-form-row">
              <div className="form-group">
                <label htmlFor="full_name">Full Name</label>
                <input
                  id="full_name"
                  name="full_name"
                  placeholder="John Doe"
                  value={form.full_name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  name="username"
                  placeholder="johndoe"
                  value={form.username}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@university.edu"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
            </div>

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="register-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;
