import Analysis from "../models/Analysis.js";

export const saveAnalysis = async (req, res) => {
  try {
    const { resumeFileName, jobDescription, score, domain, highlights, skills, resumeText } = req.body;

    const analysis = await Analysis.create({
      resumeFileName,
      jobDescription,
      score,
      domain,
      highlights,
      skills,
      resumeText
    });

    res.json({
      success: true,
      analysisId: analysis._id,
      message: "Analysis saved successfully"
    });
  } catch (err) {
    console.error("Save analysis error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getAllAnalyses = async (req, res) => {
  try {
    const analyses = await Analysis.find().sort({ createdAt: -1 }).limit(20);
    res.json({
      success: true,
      analyses
    });
  } catch (err) {
    console.error("Get analyses error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getAnalysisById = async (req, res) => {
  try {
    const { id } = req.params;
    const analysis = await Analysis.findById(id);

    if (!analysis) {
      return res.status(404).json({ error: "Analysis not found" });
    }

    res.json({
      success: true,
      analysis
    });
  } catch (err) {
    console.error("Get analysis error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const deleteAnalysis = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Analysis.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({ error: "Analysis not found" });
    }

    res.json({
      success: true,
      message: "Analysis deleted successfully"
    });
  } catch (err) {
    console.error("Delete analysis error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const deleteMultiple = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: "Please provide an array of IDs" });
    }

    const result = await Analysis.deleteMany({ _id: { $in: ids } });

    res.json({
      success: true,
      message: `${result.deletedCount} analyses deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    console.error("Delete multiple error:", err);
    res.status(500).json({ error: err.message });
  }
};
