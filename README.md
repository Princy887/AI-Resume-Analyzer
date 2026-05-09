 AI Resume Analyzer

Project Overview
This project is an AI-powered Resume Analyzer web application.

Users can:
- Upload PDF resumes
- Extract resume text
- Analyze resumes using AI
- Get feedback and suggestions

## Technologies Used

Frontend:
- HTML/CSS
- React
- Vite
- JS

Backend:
- Python

AI:
- Google Gemini AI API

PDF Parsing:
- PyPDF2

Environment Variables :
- python-dotenv

---

## Features

- Resume Upload
- PDF Text Extraction
- AI Resume Analysis
- Resume Score
- Strengths and Weaknesses
- Suggestions for Improvement
- Section-wise Scoring
- Analysis report download
---

1. Install Frontend Dependencies

npm install


2. Install Backend Dependencies

py -m pip install flask flask-cors PyPDF2 python-dotenv google-generativeai


3. Create .env File Inside Backend Folder

Add your Gemini API Key:

GEMINI_API_KEY=your_api_key_here


4. Start Backend Server

py app.py

Backend runs on:
http://127.0.0.1:5000


5. Run Frontend

npm run dev

Frontend runs on:
http://localhost:5173
```

---

AI Usage (ANTI-GRAVITY AI)

AI tools were heavily used during the development of this project for UI design, code generation, debugging, and resume analysis integration.

UI/UX Design Assistance
- A reference design and UI/UX requirements for the homepage and output dashboard were first generated using ChatGPT
- Based on the generated design ideas and images, frontend code structure was created and customized.

Code Generation
-The majority of the project code was developed using Antigravity AI
-It helped generate:
*React frontend code
*Flask backend code
*Styling (CSS)
*Gemini AI integration
*Resume analysis dashboard

Error Debugging
 -Whenever errors appeared in the output page or terminal:
1.Console/terminal errors were checked first.
2.Those errors were copied and pasted into Antigravity AI.
3.Antigravity AI automatically suggested fixes and corrected the code.


ChatGPT was also used  for:
1.Syntax error debugging
2.React JSX fixes
3.Flask backend fixes
4.Gemini API troubleshooting
5.Project structure improvements

AI Resume Analysis
-Google Gemini AI was integrated into the backend to analyze resumes against job descriptions.

Prompt Used
Analyze this resume against the given job description.

Provide:
- Match score percentage
- 50–60 word professional profile summary
- Section-wise scores
- Strengths
- Weaknesses
- Missing skills
- Suggestions for improvement

Return only valid JSON output.
---

## Limitations

- Gemini API free-tier quota limitations
- AI response may vary slightly for the same resume
- Some PDFs may not extract text properly
- Complex resume designs can affect parsing accuracy
- Download report currently uses browser print method

---

## Improvements Possible

- Add DOCX support
- Resume-job matching
- Deploy project online
- Add dark mode UI
- Support multiple job description comparison
- Add keyword highlighting
- Add login and history tracking
---

## Challenges Faced

- PDF text extraction issues
- Gemini API quota and model errors
- Backend and frontend connection debugging
- JSON formatting issues from AI response
- React JSX syntax errors
- CORS and localhost server issues
- Handling invalid file uploads
- Making AI output consistent
