import { useState } from "react";
import "./App.css";

function App() {

  const [file, setFile] = useState(null);

  const [jobDescription, setJobDescription] = useState("");

  const [loading, setLoading] = useState(false);

  const [uploadMessage, setUploadMessage] = useState("");

  const [uploadStatus, setUploadStatus] = useState("");

  const [analysisResult, setAnalysisResult] = useState(null);

  // FILE UPLOAD
  const handleFileUpload = (e) => {

    const selectedFile = e.target.files[0];

    if (!selectedFile) {

      setUploadMessage("No file selected");
      setUploadStatus("error");
      return;
    }

    // CHECK PDF
    if (selectedFile.type !== "application/pdf") {

      setUploadMessage("Please upload PDF only");
      setUploadStatus("error");
      return;
    }

    // CHECK SIZE
    if (selectedFile.size > 5 * 1024 * 1024) {

      setUploadMessage("File size should be below 5MB");
      setUploadStatus("error");
      return;
    }

    setFile(selectedFile);

    setUploadMessage("PDF Uploaded Successfully");

    setUploadStatus("success");
  };

  // ANALYZE RESUME
  const analyzeResume = async () => {

    if (!file) {

      alert("Please upload resume");
      return;
    }

    if (!jobDescription.trim()) {

      alert("Please enter job description");
      return;
    }

    setLoading(true);

    try {

      const formData = new FormData();

      formData.append("resume", file);

      formData.append(
        "jobDescription",
        jobDescription
      );

      const response = await fetch(
        "http://127.0.0.1:5000/upload",
        {
          method: "POST",
          body: formData
        }
      );

      // CHECK SERVER
      if (!response.ok) {

        throw new Error("Server Error");
      }

      const data = await response.json();

      console.log(data);

      if (data.success) {

        setAnalysisResult(data.data);

      } else {

        alert(data.message || "Analysis Failed");
      }

    } catch (error) {

      console.log(error);

      alert("Backend connection failed");

    } finally {

      setLoading(false);
    }
  };

  // DOWNLOAD REPORT
  const downloadReport = () => {

    window.print();
  };

  return (

    <div className="main-container">

      {/* GLOW EFFECTS */}

      <div className="background-glow glow1"></div>

      <div className="background-glow glow2"></div>

      {/* HERO SECTION */}

      <div className="hero-section">

        <h1>

          <span>AI</span> Resume Analyzer ✨

        </h1>

        <div className="line"></div>

        <p>

          Upload your resume and compare it with the job description using AI

        </p>

      </div>

      {/* CARD */}

      <div className="upload-card">

        {/* STEP 1 */}

        <div className="section-title">

          1. Upload Your Resume (PDF)

        </div>

        <label className="upload-area">

          <div className="pdf-icon">

            📄

          </div>

          <h3>

            Drag & Drop your PDF here

          </h3>

          <p>

            or click to browse

          </p>

          <div className="upload-btn">

            ⬆ Choose PDF File

          </div>

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileUpload}
          />

        </label>

        {/* FILE NAME */}

        {file && (

          <div className="file-name">

            📁 {file.name}

          </div>
        )}

        {/* STATUS */}

        {uploadMessage && (

          <div
            className={
              uploadStatus === "success"
                ? "success-message"
                : "error-message"
            }
          >

            {uploadMessage}

          </div>
        )}

        <div className="secure-text">

          🔒 Your file is secure and analyzed privately

        </div>

        {/* STEP 2 */}

        <div className="section-title second">

          2. Add Job Description

        </div>

        <textarea
          placeholder="Paste job description here..."
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
        />

        {/* BUTTON */}

        <button onClick={analyzeResume}>

          ✨ Analyze Resume

        </button>

        {/* LOADING */}

        {loading && (

          <div className="loading">

            ⏳ AI is analyzing your resume...

          </div>
        )}

        {/* RESULT */}

        {analysisResult && (

          <div className="result-container">

            {/* MATCH SCORE */}

            <div className="result-card">

              <h2>📊 Match Score</h2>

              <div className="score-box">

                <div
                  className="gauge-circle"
                  style={{
                    "--score":
                      analysisResult.match_score || 0
                  }}
                >

                  <span>

                    {analysisResult.match_score || 0}%

                  </span>

                </div>

                <div className="match-text">

                  ATS Compatibility Score

                </div>

              </div>

            </div>

            {/* PROFILE SUMMARY */}

            <div className="result-card">

              <h2>👤 Profile Summary</h2>

              <p>

                {analysisResult.profile_summary}

              </p>

              <button
                className="download-report-btn"
                onClick={downloadReport}
              >

                📥 Download Report

              </button>

            </div>

            {/* SECTION SCORE */}

            <div className="result-card full-width">

              <h2>📈 Section-wise Score</h2>

              <div className="section-score-container">

                {/* SKILLS */}

                <div className="skill-box">

                  <div className="skill-header">

                    <span>Skills</span>

                    <span>
                      {analysisResult.section_scores?.skills || 0}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${analysisResult.section_scores?.skills || 0}%`
                      }}
                    ></div>

                  </div>

                </div>

                {/* EXPERIENCE */}

                <div className="skill-box">

                  <div className="skill-header">

                    <span>Experience</span>

                    <span>
                      {analysisResult.section_scores?.experience || 0}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${analysisResult.section_scores?.experience || 0}%`
                      }}
                    ></div>

                  </div>

                </div>

                {/* PROJECTS */}

                <div className="skill-box">

                  <div className="skill-header">

                    <span>Projects</span>

                    <span>
                      {analysisResult.section_scores?.projects || 0}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${analysisResult.section_scores?.projects || 0}%`
                      }}
                    ></div>

                  </div>

                </div>

                {/* EDUCATION */}

                <div className="skill-box">

                  <div className="skill-header">

                    <span>Education</span>

                    <span>
                      {analysisResult.section_scores?.education || 0}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${analysisResult.section_scores?.education || 0}%`
                      }}
                    ></div>

                  </div>

                </div>

              </div>

            </div>

            {/* STRENGTHS */}

            <div className="result-card">

              <h2>✅ Strengths</h2>

              <ul>

                {analysisResult.strengths?.map(
                  (item, index) => (

                    <li key={index}>

                      {item}

                    </li>
                  )
                )}

              </ul>

            </div>

            {/* WEAKNESSES */}

            <div className="result-card">

              <h2>⚠ Weaknesses</h2>

              <ul>

                {analysisResult.weaknesses?.map(
                  (item, index) => (

                    <li key={index}>

                      {item}

                    </li>
                  )
                )}

              </ul>

            </div>

            {/* MISSING AREAS */}

            <div className="result-card">

              <h2>❌ Missing Areas</h2>

              <ul>

                {analysisResult.missing_areas?.map(
                  (item, index) => (

                    <li key={index}>

                      {item}

                    </li>
                  )
                )}

              </ul>

            </div>

            {/* SUGGESTIONS */}

            <div className="result-card">

              <h2>💡 Suggestions</h2>

              <ul>

                {analysisResult.suggestions?.map(
                  (item, index) => (

                    <li key={index}>

                      {item}

                    </li>
                  )
                )}

              </ul>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;