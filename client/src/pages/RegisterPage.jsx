import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../auth/api.js";
import FormCard from "../components/FormCard.jsx";
import { useAuth } from "../auth/AuthProvider.jsx";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/api/auth/register", {
        name,
        email,
        phone,
        designation,
        password,
      });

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
        title="Create your account"
        subtitle="Fast, secure registration using JWT cookies"
      >
        <form className="form" onSubmit={onSubmit}>
          {error ? <div className="alert alertError">{error}</div> : null}

          <label className="field">
            <span>Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              autoComplete="name"
              required
            />
          </label>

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
            <span>Phone</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              autoComplete="tel"
              required
            />
          </label>

          <label className="field">
            <span>Designation</span>
            <input
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              type="text"
              autoComplete="organization-title"
              placeholder="e.g. Software Engineer"
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="new-password"
              required
            />
            <small className="hint">Min 8 characters</small>
          </label>

          <button className="btn btnPrimary" disabled={loading} type="submit">
            {loading ? "Creating…" : "Register"}
          </button>

          <div className="muted">
            Already have an account?{" "}
            <Link to="/login" className="link">
              Login
            </Link>
          </div>
        </form>
      </FormCard>
    </div>
  );
}
