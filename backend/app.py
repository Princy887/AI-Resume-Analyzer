from flask import Flask, request, jsonify
from flask_cors import CORS
from PyPDF2 import PdfReader
from dotenv import load_dotenv
import openai
import os
import json

# LOAD ENV VARIABLES
load_dotenv()

# FLASK APP
app = Flask(__name__)
CORS(app)

# OPENAI API KEY
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_API_KEY:
    raise ValueError(
        "OPENAI_API_KEY not found in .env file"
    )

# OPENAI CLIENT
client = OpenAI(
    api_key=OPENAI_API_KEY
)

# UPLOAD FOLDER
UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


# HOME ROUTE
@app.route("/")
def home():

    return jsonify({
        "success": True,
        "message": "AI Resume Analyzer Backend Running"
    })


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

        # FILE VALIDATION
        if file.filename == "":

            return jsonify({
                "success": False,
                "message": "Please upload resume"
            }), 400

        # PDF VALIDATION
        if not file.filename.lower().endswith(".pdf"):

            return jsonify({
                "success": False,
                "message": "Only PDF files allowed"
            }), 400

        # FILE SIZE VALIDATION
        file.seek(0, os.SEEK_END)

        file_size = file.tell()

        file.seek(0)

        if file_size > 5 * 1024 * 1024:

            return jsonify({
                "success": False,
                "message": "File size must be below 5MB"
            }), 400

        # JOB DESCRIPTION VALIDATION
        if not job_description:

            return jsonify({
                "success": False,
                "message": "Job Description required"
            }), 400

        # SAVE FILE
        filepath = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        file.save(filepath)

        # READ PDF
        try:

            reader = PdfReader(filepath)

            resume_text = ""

            for page in reader.pages:

                text = page.extract_text()

                if text:
                    resume_text += text

        except Exception:

            return jsonify({
                "success": False,
                "message": "Unable to read PDF"
            }), 400

        # EMPTY PDF CHECK
        if not resume_text.strip():

            return jsonify({
                "success": False,
                "message": "No readable text found in PDF"
            }), 400

        # AI PROMPT
        prompt = f"""
You are an advanced ATS Resume Analyzer.

Analyze the resume against the job description.

Return ONLY valid JSON.

JSON FORMAT:

{{
  "match_score": 85,

  "profile_summary":
  "Write a professional 50-60 word profile summary about the candidate based on resume and job description.",

  "section_scores": {{
    "skills": 90,
    "experience": 82,
    "projects": 75,
    "education": 88
  }},

  "strengths": [
    "point 1",
    "point 2",
    "point 3"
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

IMPORTANT RULES:
- Match score must be realistic
- Section scores must be realistic percentages
- Profile summary should contain 50-60 words
- Strengths should match JD and Resume
- Weaknesses should identify missing areas
- Suggestions should improve ATS score
- Return ONLY JSON
- No markdown
- No explanation

JOB DESCRIPTION:
{job_description}

RESUME:
{resume_text}
"""

        # OPENAI REQUEST
        response = client.chat.completions.create(

            model="gpt-4o-mini",

            messages=[

                {
                    "role": "system",
                    "content":
                    "You are a professional AI Resume Analyzer."
                },

                {
                    "role": "user",
                    "content": prompt
                }

            ],

            temperature=0.3

        )

        # GET RESPONSE
        raw_output = response.choices[0].message.content

        # CLEAN OUTPUT
        cleaned_output = raw_output.replace(
            "```json",
            ""
        ).replace(
            "```",
            ""
        ).strip()

        # CONVERT TO JSON
        try:

            parsed_json = json.loads(
                cleaned_output
            )

        except json.JSONDecodeError:

            return jsonify({
                "success": False,
                "message": "Invalid AI response",
                "raw_output": raw_output
            }), 500

        # SUCCESS RESPONSE
        return jsonify({

            "success": True,

            "data": parsed_json

        })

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