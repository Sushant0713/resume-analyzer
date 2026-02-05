import mongoose from "mongoose";

const JobDescriptionSchema = new mongoose.Schema({
  title: String,
  description: String,
  domain: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("JobDescription", JobDescriptionSchema);
