import React from "react";

export default function PlanCard() {
  return (
    <section className="card card--plan">
      <h2 className="card__title">Choose Your Plan</h2>
      <div className="plan-grid">
        <div className="plan-card">
          <h3>Free</h3>
          <p className="plan-price">$0</p>
          <ul className="plan-features">
            <li>1 Resume Generation</li>
            <li>Basic ATS analysis</li>
          </ul>
          <button className="button button--outline">Get Started</button>
        </div>
        <div className="plan-card plan-card--featured">
          <h3>Pro</h3>
          <p className="plan-price">
            $9.99<span>/mo</span>
          </p>
          <ul className="plan-features">
            <li>Unlimited Resumes</li>
            <li>Cover Letter Generator</li>
            <li>Premium Templates</li>
          </ul>
          <button className="button">Upgrade Now</button>
        </div>
      </div>
    </section>
  );
}
