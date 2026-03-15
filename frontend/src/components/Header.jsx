import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand__logo" aria-hidden="true">
          ⚙️
        </div>
        <div>
          <h1>CareerForge Pro</h1>
          <p className="subtitle">ATS‑Proof Resume Generator & Job Matcher</p>
        </div>
      </div>

      <nav className="nav">
        <Link
          to="/"
          className={`nav__link ${location.pathname === "/" ? "nav__link--active" : ""}`}
        >
          Dashboard
        </Link>
        <Link
          to="/pricing"
          className={`nav__link ${location.pathname === "/pricing" ? "nav__link--active" : ""}`}
        >
          Pricing
        </Link>
      </nav>

      <div className="account">
        <button className="account__button" type="button">
          My Account ▾
        </button>
      </div>
    </header>
  );
}
