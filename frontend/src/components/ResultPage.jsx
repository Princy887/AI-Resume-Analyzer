function ResultPage({ result, setResult }) {

  return (

    <div className="result-container">

      <div className="top-bar">

        <h1>AI Resume Analyzer</h1>

        <button onClick={() => setResult(null)}>
          New Analysis
        </button>

      </div>

      <div className="grid">

        <div className="card score-card">
          <h2>Match Score</h2>
          <div className="score-circle">
            {result.score || "82"}%
          </div>
        </div>

        <div className="card">
          <h2>Profile Summary</h2>
          <p>{result.summary}</p>
        </div>

        <div className="card">
          <h2>Strengths</h2>
          <ul>
            {result.strengths?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Weaknesses</h2>
          <ul>
            {result.weaknesses?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Missing Areas</h2>
          <ul>
            {result.missing_skills?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Improvement Suggestions</h2>
          <ul>
            {result.suggestions?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}

export default ResultPage;