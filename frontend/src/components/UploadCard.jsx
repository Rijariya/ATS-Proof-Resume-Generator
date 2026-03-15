import React, { useRef } from "react";
import { GlobalWorkerOptions, getDocument } from "pdfjs-dist/legacy/build/pdf";
import pdfjsWorker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = pdfjsWorker;

export default function UploadCard({
  resume,
  jobDescription,
  onResumeChange,
  onJobDescriptionChange,
  onAnalyze,
  loading,
  onUploadFile,
}) {
  const fileInput = useRef(null);

  const handleChooseFile = () => {
    fileInput.current?.click();
  };

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    const file = files[0];

    if (file.type === "text/plain") {
      // Handle .txt files
      const text = await file.text();
      onUploadFile(text);
    } else if (file.type === "application/pdf") {
      // Handle .pdf files
      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await getDocument({ data: arrayBuffer }).promise;
        let text = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item) => item.str).join(" ") + "\n";
        }
        onUploadFile(text);
      } catch (error) {
        console.error("Error parsing PDF:", error);
        alert("Failed to parse PDF. Please try a different file.");
      }
    } else {
      alert("Unsupported file type. Please upload a .txt or .pdf file.");
    }
    // Reset input
    e.target.value = "";
  };

  return (
    <section className="card card--primary">
      <h2 className="card__title">Upload Your Resume</h2>
      <p className="card__subtitle">
        Paste your resume or upload a text/PDF file.
      </p>

      <textarea
        className="input textarea"
        placeholder="Paste your resume here..."
        value={resume}
        onChange={(e) => onResumeChange(e.target.value)}
      />

      <div className="upload-row">
        <button
          type="button"
          className="button button--secondary"
          onClick={handleChooseFile}
        >
          Upload Resume
        </button>
        <span className="upload-hint">
          Supports .txt and .pdf files (will be inserted into the textarea)
        </span>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept=".txt,.pdf"
        className="visually-hidden"
        onChange={handleFileChange}
      />

      <h3 className="card__title">Paste Job Description</h3>
      <textarea
        className="input textarea"
        placeholder="Paste job description here..."
        value={jobDescription}
        onChange={(e) => onJobDescriptionChange(e.target.value)}
      />

      <button
        className="button button--primary button--full"
        onClick={onAnalyze}
        disabled={loading || !resume.trim() || !jobDescription.trim()}
      >
        {loading ? "Analyzing…" : "Analyze & Optimize"}
      </button>
    </section>
  );
}
