import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema({
  text: String,
  domain: String,
  fileName: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Resume", ResumeSchema);
