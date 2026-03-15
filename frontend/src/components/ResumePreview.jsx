import React from "react";

export default function ResumePreview({ resumeText }) {
  return (
    <section className="card card--template">
      <h2 className="card__title">Resume Preview</h2>
      <p className="card__subtitle">
        Preview the optimized resume in a clean template.
      </p>

      <div className="resume-template">
        <div className="resume-header">
          <div>
            <h3>John Doe</h3>
            <p className="resume-meta">
              johndoe@email.com • (123) 456‑7890 • linkedin.com/in/johndoe
            </p>
          </div>
        </div>

        <div className="resume-section">
          <h4>Professional Summary</h4>
          <p>
            Results-driven Full Stack Developer with expertise in React.js,
            Node.js, and MongoDB in Agile environments.
          </p>
        </div>

        <div className="resume-section">
          <h4>Experience</h4>
          <ul>
            <li>
              Developed scalable web applications using React.js, Node.js, and
              MongoDB.
            </li>
            <li>Built RESTful APIs and integrated MongoDB databases.</li>
            <li>Led an Agile team to deliver projects on time.</li>
          </ul>
        </div>

        <div className="resume-section">
          <h4>Skills</h4>
          <p>
            React.js, Node.js, RESTful APIs, MongoDB, Agile Methodology, Team
            Leadership
          </p>
        </div>

        <div className="resume-section">
          <h4>Education</h4>
          <p>B.S. in Computer Science, XYZ University</p>
        </div>

        {resumeText && (
          <div className="resume-section">
            <h4>Optimized Resume Content</h4>
            <pre className="resume-raw">{resumeText}</pre>
          </div>
        )}
      </div>
    </section>
  );
}
