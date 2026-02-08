import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PdfUploader from "../components/PdfUploader";
import JDInput from "../components/JDInput";
import { matchResume } from "../api/match";

export default function UploadPage() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    // Validation
    if (!resumeFile || !jobDesc.trim()) {
      setError("Please upload resume and enter Job Description");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await matchResume(resumeFile, jobDesc);
      console.log("Backend response:", data);

      // Navigate to results page with data
      navigate("/results", { 
        state: { 
          results: data,
          fileName: resumeFile.name,
          jobDescription: jobDesc
        } 
      });
    } catch (error) {
      console.error("Error submitting:", error);
      setError(error.response?.data?.error || "Error analyzing resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 bg-gray-100">
      <h1 className="text-3xl font-bold mb-8">Upload Resume for Analysis</h1>

      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-3xl">
        {/* PdfUploader child */}
        <PdfUploader onUpload={setResumeFile} />

        {/* JDInput child */}
        <JDInput value={jobDesc} onChange={setJobDesc} />

        {error && (
          <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`mt-6 w-full py-2 rounded-lg text-white ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          } transition`}
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>
    </div>
  );
}
