import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../auth/api.js";
import FormCard from "../components/FormCard.jsx";
import { useAuth } from "../auth/AuthProvider.jsx";

export default function LoginPage() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/api/auth/login", { email, password });
      await refreshUser();
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pageCenter">
      <FormCard
        title="Welcome back"
        subtitle="Sign in to your ZenMart dashboard"
      >
        <form className="form" onSubmit={onSubmit}>
          {error ? <div className="alert alertError">{error}</div> : null}

          <label className="field">
            <span>Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
              required
            />
          </label>

          <button className="btn btnPrimary" disabled={loading} type="submit">
            {loading ? "Signing in…" : "Login"}
          </button>

          <div className="muted">
            New here?{" "}
            <Link to="/register" className="link">
              Create an account
            </Link>
          </div>
        </form>
      </FormCard>
    </div>
  );
}
