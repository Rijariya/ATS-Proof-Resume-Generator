import React from "react";
import { Link } from "react-router-dom";

export default function Pricing() {
  return (
    <div className="app">
      <div className="pricing-container">
        <h1>Pricing Plans</h1>
        <p>Choose the plan that fits your career needs.</p>

        <div className="pricing-grid">
          <div className="pricing-card">
            <h2>Free</h2>
            <p className="price">$0</p>
            <ul>
              <li>1 Resume Generation per month</li>
              <li>Basic ATS analysis</li>
              <li>Standard templates</li>
            </ul>
            <Link to="/" className="button button--primary">
              Get Started
            </Link>
          </div>

          <div className="pricing-card pricing-card--featured">
            <h2>Pro</h2>
            <p className="price">
              $9.99<span>/mo</span>
            </p>
            <ul>
              <li>Unlimited Resume Generations</li>
              <li>Advanced ATS analysis</li>
              <li>Premium templates</li>
              <li>Cover Letter Generator</li>
              <li>Priority support</li>
            </ul>
            <button className="button button--primary">Upgrade Now</button>
          </div>

          <div className="pricing-card">
            <h2>Enterprise</h2>
            <p className="price">Contact Us</p>
            <ul>
              <li>Everything in Pro</li>
              <li>Team collaboration</li>
              <li>Custom integrations</li>
              <li>Dedicated account manager</li>
            </ul>
            <button className="button button--secondary">Contact Sales</button>
          </div>
        </div>
      </div>
    </div>
  );
}
