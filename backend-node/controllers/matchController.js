import fs from "fs";
import { callPythonAPI } from "../utils/callPython.js";

export const matchResume = async (req, res) => {
  try {
    // With .fields(), the file is in req.files["fieldname"][0]
    const fileArray = req.files?.resume;
    const file = fileArray ? fileArray[0] : null;
    const { jd, domain: providedDomain } = req.body;

    if (!file || !jd) {
      return res.status(400).json({ error: "Resume or Job Description missing" });
    }

    // Convert PDF to base64 and extract text using Python API
    const pdfBuffer = fs.readFileSync(file.path);
    const pdfBase64 = pdfBuffer.toString("base64");
    
    const extracted = await callPythonAPI("extract", { file: pdfBase64 });
    const resumeText = extracted.resumeText;

    // Delete uploaded file
    fs.unlinkSync(file.path);

    // Auto-detect domain if not provided
    let domain = providedDomain;
    if (!domain) {
      const domainRes = await callPythonAPI("domain", { text: resumeText });
      domain = domainRes.domain;
    }

    // Call Python API for matching
    const pythonRes = await callPythonAPI("match", {
      resumeText,
      jobDescription: jd,
      domain,
    });

    res.json({
      success: true,
      score: pythonRes.score,
      highlights: pythonRes.highlights,
      domain,
    });

  } catch (err) {
    console.error("Match error:", err);
    res.status(500).json({ error: err.message, details: err.stack });
  }
};
