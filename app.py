from flask import Flask, request, jsonify
from flask_cors import CORS
from PyPDF2 import PdfReader
from dotenv import load_dotenv

import os
import json
import google.generativeai as genai

# LOAD ENV
load_dotenv()

# FLASK APP
app = Flask(__name__)
CORS(app)

# GEMINI API KEY
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")

genai.configure(api_key=GEMINI_API_KEY)

# UPLOAD FOLDER
UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# HOME ROUTE
@app.route("/")
def home():
    return "AI Resume Analyzer Backend Running"

# UPLOAD ROUTE
@app.route("/upload", methods=["POST"])
def upload_resume():

    try:

        # CHECK FILE
        if "resume" not in request.files:

            return jsonify({
                "success": False,
                "message": "No file uploaded"
            }), 400

        file = request.files["resume"]

        # JOB DESCRIPTION
        job_description = request.form.get(
            "jobDescription",
            ""
        ).strip()

        # VALIDATIONS

        if file.filename == "":

            return jsonify({
                "success": False,
                "message": "Please select PDF file"
            }), 400

        if not file.filename.lower().endswith(".pdf"):

            return jsonify({
                "success": False,
                "message": "Only PDF files allowed"
            }), 400

        if not job_description:

            return jsonify({
                "success": False,
                "message": "Job description required"
            }), 400

        # SAVE FILE
        filepath = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        file.save(filepath)

        # READ PDF
        reader = PdfReader(filepath)

        resume_text = ""

        for page in reader.pages:

            text = page.extract_text()

            if text:
                resume_text += text

        # CHECK EMPTY RESUME
        if not resume_text.strip():

            return jsonify({
                "success": False,
                "message": "Could not extract text from PDF"
            }), 400

        # AI PROMPT
        prompt = f"""
You are a professional ATS Resume Analyzer AI.

Analyze the resume against the job description carefully.

Return ONLY valid JSON.

JSON FORMAT:

{{
  "match_score": 85,

  "profile_summary":
  "Write a professional 50 to 60 words profile summary based on the resume and job description.",

  "section_scores": {{
    "skills": 90,
    "experience": 82,
    "projects": 75,
    "education": 88,
    "communication": 80
  }},

  "strengths": [
    "point 1",
    "point 2",
    "point 3",
    "point 4"
  ],

  "weaknesses": [
    "point 1",
    "point 2",
    "point 3"
  ],

  "missing_areas": [
    "point 1",
    "point 2",
    "point 3"
  ],

  "suggestions": [
    "point 1",
    "point 2",
    "point 3"
  ]
}}

RULES:
- Match score should be realistic
- Give professional output
- Summary must be 50-60 words
- Section scores must be percentages
- Return clean JSON only
- No markdown
- No explanation text

JOB DESCRIPTION:
{job_description}

RESUME:
{resume_text}
"""

        # GEMINI MODEL
        model = genai.GenerativeModel(
            "gemini-2.0-flash"
        )

        # GENERATE RESPONSE
        response = model.generate_content(prompt)

        raw_output = response.text

        # CLEAN OUTPUT
        cleaned_output = raw_output.replace(
            "```json",
            ""
        ).replace(
            "```",
            ""
        ).strip()

        # CONVERT TO JSON
        parsed_json = json.loads(cleaned_output)

        # SUCCESS RESPONSE
        return jsonify({
            "success": True,
            "data": parsed_json
        })

    except json.JSONDecodeError:

        return jsonify({
            "success": False,
            "message": "Invalid JSON returned from Gemini"
        }), 500

    except Exception as e:

        print("SERVER ERROR:", e)

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

# RUN SERVER
if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )