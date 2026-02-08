import mongoose from "mongoose";

const AnalysisSchema = new mongoose.Schema({
  resumeFileName: String,
  jobDescription: String,
  score: Number,
  domain: String,
  highlights: Array,
  skills: Array,
  resumeText: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Analysis", AnalysisSchema);
