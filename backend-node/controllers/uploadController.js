import { callPythonAPI } from "../utils/callPython.js";
import Resume from "../models/Resume.js";

export const uploadResume = async (req, res) => {
  try {
    const pdfBuffer = req.file.buffer.toString("base64");

    const extracted = await callPythonAPI("extract", { file: pdfBuffer });

    const saved = await Resume.create({
      text: extracted.resumeText,
      fileName: req.file.originalname
    });

    res.json({
      success: true,
      resumeText: extracted.resumeText,
      resumeId: saved._id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
