import { useState } from "react";
import { FaFilePdf } from "react-icons/fa";

function UploadPage({ setResult }) {

  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {

    if (!file) {
      setMessage("Please upload a PDF file");
      return;
    }

    if (file.type !== "application/pdf") {
      setMessage("Only PDF files allowed");
      return;
    }

    setMessage("Analyzing Resume...");

    const formData = new FormData();

    formData.append("resume", file);

    // IMPORTANT
    formData.append("jobDescription", jobDesc);

    try {

      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log(data);

      if (data.success) {

        try {

          // Clean Gemini response
          let cleanedText = data.data
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

          // Convert string to JSON
          const parsedData = JSON.parse(cleanedText);

          // Send to ResultPage
          setResult(parsedData);

        } catch (error) {

          console.log(error);

          setMessage("Error parsing AI response");

        }

      } else {

        setMessage(data.message);

      }

    } catch (error) {

      console.log(error);

      setMessage("Server Error");

    }
  };

  return (

    <div className="main-container">

      <h1>
        <span>AI</span> Resume Analyzer
      </h1>

      <p className="subtitle">
        Upload your resume and add the job description
      </p>

      <div className="upload-card">

        <h2>1. Upload Your Resume (PDF)</h2>

        <div className="drop-zone">

          <FaFilePdf className="pdf-icon" />

          <p>Drag & Drop your PDF here</p>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

        </div>

        <p className="status">{message}</p>

        <h2>2. Add Job Description</h2>

        <textarea
          placeholder="Paste job description here..."
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
        />

        <button onClick={handleSubmit}>
          Analyze Resume
        </button>

      </div>

    </div>
  );
}

export default UploadPage;