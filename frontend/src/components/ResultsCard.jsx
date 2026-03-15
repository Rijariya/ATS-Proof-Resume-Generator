import React from "react";
import jsPDF from "jspdf";

function ScoreGauge({ score }) {
  const safeScore = Math.min(100, Math.max(0, score ?? 0));
  const angle = (safeScore / 100) * 180;

  return (
    <div className="gauge" aria-label={`ATS score: ${safeScore}%`}>
      <div className="gauge__arc" style={{ "--angle": `${angle}deg` }} />
      <div className="gauge__value">
        <span className="gauge__number">{safeScore}</span>
        <span className="gauge__percent">%</span>
      </div>
    </div>
  );
}

export default function ResultsCard({
  result,
  recommendations,
  onRewrite,
  onDownload,
  loading,
}) {
  const hasResult = Boolean(result?.optimizedResume);

  const handleDownloadPDF = () => {
    if (!result?.optimizedResume) return;

    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("CareerForge Pro - Optimized Resume", 20, 30);
    doc.setFontSize(12);
    doc.text(`ATS Score: ${result.atsScore}%`, 20, 50);
    doc.text("Optimized Resume:", 20, 70);
    const lines = doc.splitTextToSize(result.optimizedResume, 170);
    doc.text(lines, 20, 80);
    doc.save("optimized-resume.pdf");
  };

  return (
    <section className="card card--secondary">
      <div className="results-header">
        <h2 className="card__title">Optimization Results</h2>
        <p className="card__subtitle">
          Get an ATS match score and action items.
        </p>
      </div>

      {hasResult ? (
        <>
          <div className="results-grid">
            <div className="results-score">
              <ScoreGauge score={result.atsScore} />
              <p className="score-label">
                {result.atsScore >= 75
                  ? "High Match"
                  : result.atsScore >= 50
                    ? "Moderate Match"
                    : "Low Match"}
              </p>
            </div>
            <div className="results-recs">
              <h3>Recommendations</h3>
              <ul className="recommendation-list">
                {recommendations.map((rec) => (
                  <li
                    key={rec.label}
                    className={
                      rec.found
                        ? "recommendation--good"
                        : "recommendation--miss"
                    }
                  >
                    <span className="recommendation__icon" aria-hidden="true">
                      {rec.found ? "✔" : "⚠"}
                    </span>
                    <span>{rec.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="button-row">
            <button
              type="button"
              className="button button--secondary"
              onClick={onRewrite}
              disabled={loading}
            >
              Rewrite Resume
            </button>
            <button
              type="button"
              className="button button--primary"
              onClick={handleDownloadPDF}
              disabled={loading}
            >
              Download PDF
            </button>
          </div>

          <div className="optimized-preview">
            <h3>Optimized Resume</h3>
            <pre className="optimized-text">{result.optimizedResume}</pre>
          </div>
        </>
      ) : (
        <div className="results-empty">
          <p>
            Run an analysis to see your ATS score, recommendations, and a
            rewritten resume.
          </p>
        </div>
      )}
    </section>
  );
}
