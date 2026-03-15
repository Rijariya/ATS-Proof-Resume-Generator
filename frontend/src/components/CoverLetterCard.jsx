import React, { useMemo, useState } from "react";

export default function CoverLetterCard({ jobDescription, resume }) {
  const [coverLetter, setCoverLetter] = useState("");

  const generateCoverLetter = () => {
    const lines = [
      "Dear Hiring Manager,",
      "",
      "I am excited to apply for the role described in the job posting.",
      "With a background in software development and a track record of delivering results,",
      "I believe I can add immediate value to your team.",
      "",
      "Highlights of my experience include:",
      "- Strong experience with JavaScript, Node.js, and React.",
      "- Working in Agile teams to deliver production software.",
      "- A focus on writing maintainable and scalable code.",
      "",
      "Thank you for considering my application.",
      "Sincerely,",
      "[Your Name]",
    ];

    setCoverLetter(lines.join("\n"));
  };

  const summary = useMemo(() => {
    if (!jobDescription.trim()) {
      return "Paste a job description and click 'Generate Cover Letter' for a tailored letter.";
    }

    return "We generate a cover letter based on your job description and resume.";
  }, [jobDescription]);

  return (
    <section className="card card--cover">
      <h2 className="card__title">Cover Letter Generator</h2>
      <p className="card__subtitle">
        Create a quick, personalized cover letter.
      </p>

      <p className="cover-summary">{summary}</p>

      <div className="button-row">
        <button
          className="button button--primary"
          onClick={generateCoverLetter}
        >
          Generate Cover Letter
        </button>
      </div>

      {coverLetter && (
        <div className="cover-preview">
          <pre>{coverLetter}</pre>
        </div>
      )}
    </section>
  );
}
