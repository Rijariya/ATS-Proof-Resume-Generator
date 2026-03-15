import { useMemo, useState } from "react";
import axios from "axios";

import UploadCard from "../components/UploadCard";
import ResultsCard from "../components/ResultsCard";
import PlanCard from "../components/PlanCard";
import CoverLetterCard from "../components/CoverLetterCard";
import ResumePreview from "../components/ResumePreview";

const baseKeywords = [
  "React",
  "Node",
  "MongoDB",
  "JavaScript",
  "REST API",
  "Agile",
  "Leadership",
];

function getRecommendations(jobDescription) {
  const normalized = jobDescription.toLowerCase();

  return baseKeywords.map((keyword) => {
    const found = normalized.includes(keyword.toLowerCase());
    return {
      label: keyword,
      found,
    };
  });
}

export default function Dashboard() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const recommendations = useMemo(
    () => getRecommendations(jobDescription),
    [jobDescription],
  );

  const handleAnalyze = async () => {
    if (!resume.trim() || !jobDescription.trim()) return;

    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/resume/optimize",
        {
          resume,
          jobDescription,
        },
      );

      setResult(res.data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Something went wrong. Make sure your backend is running and try again.",
      );
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadFile = async (text) => {
    setResume(text);
    setError("");
  };

  const handleRewrite = () => {
    if (!result?.optimizedResume) return;
    setResume(result.optimizedResume);
    setResult(null);
  };

  return (
    <div className="app">
      <div className="dashboard-grid dashboard-top">
        <UploadCard
          resume={resume}
          jobDescription={jobDescription}
          onResumeChange={setResume}
          onJobDescriptionChange={setJobDescription}
          onAnalyze={handleAnalyze}
          onUploadFile={handleUploadFile}
          loading={loading}
        />

        <ResultsCard
          result={result}
          recommendations={recommendations}
          onRewrite={handleRewrite}
          loading={loading}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-grid dashboard-bottom">
        <PlanCard />
        <CoverLetterCard jobDescription={jobDescription} resume={resume} />
        <ResumePreview resumeText={result?.optimizedResume || resume} />
      </div>
    </div>
  );
}
