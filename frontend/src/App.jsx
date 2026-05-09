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

    if (selectedFile.type !== "application/pdf") {

      setUploadMessage("Please upload PDF only");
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

    if (!jobDescription) {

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

      const data = await response.json();

      console.log(data);

      if (data.success) {

        setAnalysisResult(data.data);

      } else {

        alert(data.message);
      }

    } catch (error) {

      console.log(error);

      alert("Server Error");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="main-container">

      <div className="background-glow glow1"></div>

      <div className="background-glow glow2"></div>

      <div className="hero-section">

        <h1>
          <span>AI</span> Resume Analyzer ✨
        </h1>

        <div className="line"></div>

        <p>
          Upload your resume and add the
          job description
        </p>

      </div>

      <div className="upload-card">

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

        {file && (

          <div className="file-name">

            📁 {file.name}

          </div>
        )}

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

          🔒 Your file is secure

        </div>

        <div className="section-title second">

          2. Add Job Description

        </div>

        <textarea
          placeholder="Paste job description..."
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
        />

        <button onClick={analyzeResume}>

          ✨ Analyze Resume

        </button>

        {loading && (

          <div className="loading">

            ⏳ Analyzing Resume...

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
                      analysisResult.match_score || 75
                  }}
                >

                  <span>
                    {analysisResult.match_score || 75}%
                  </span>

                </div>

                <div className="match-text">

                  Good Match

                </div>

              </div>

            </div>

            {/* PROFILE SUMMARY */}

            <div className="result-card">

              <h2>👤 Profile Summary</h2>

              <p>
                {analysisResult.profile_summary}
              </p>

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

            {/* SUGGESTION BOX */}

            <div className="result-card">

              <h2>💡 Suggestions</h2>

              <div className="empty-box">

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;