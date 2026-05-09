const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const pdfParse = require("pdf-parse");
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


// ---------- FILE STORAGE ----------

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});


// ---------- FILE FILTER ----------

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
});


// ---------- ANALYZE ROUTE ----------

app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    const jobDescription = req.body.jobDescription;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF not uploaded",
      });
    }

    // Read PDF
    const dataBuffer = fs.readFileSync(req.file.path);

    const pdfData = await pdfParse(dataBuffer);

    const resumeText = pdfData.text;

    // Gemini Prompt
    const prompt = `
You are an AI Resume Analyzer.

Analyze this resume according to the given job description.

Return JSON ONLY in this format:

{
  "matchScore": 82,
  "profileSummary": "",
  "strengths": [],
  "weaknesses": [],
  "missingAreas": [],
  "suggestions": []
}

JOB DESCRIPTION:
${jobDescription}

RESUME:
${resumeText}
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const result = await model.generateContent(prompt);

    const response = await result.response;

    const text = response.text();

    // Convert Gemini response into JSON
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "");

    const finalData = JSON.parse(cleanText);

    res.json({
      success: true,
      data: finalData,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});


// ---------- SERVER ----------

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});