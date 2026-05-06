import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider.jsx";

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navBar">
      <div className="navInner">
        <div className="brand">
          <span className="brandMark" aria-hidden>
            Z
          </span>
          <div>
            <div className="brandName">ZenMart</div>
            <div className="brandTag">Auth Portal</div>
          </div>
        </div>

        <nav className="navLinks">
          {!loading && !user ? (
            <>
              <Link className="navLink" to="/login">
                Login
              </Link>
              <Link className="navLink navLinkPrimary" to="/register">
                Register
              </Link>
            </>
          ) : (
            <>
              <Link className="navLink" to="/dashboard">
                Dashboard
              </Link>
              <button
                className="navLink navBtn"
                onClick={async () => {
                  await logout();
                  navigate("/login");
                }}
                type="button"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
