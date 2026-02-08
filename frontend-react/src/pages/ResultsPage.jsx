import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ScoreCard from "../components/ScoreCard";
import HighlightedResume from "../components/HighlightedResume";
import { saveAnalysis } from "../api/analysis";

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (location.state?.results) {
      setResults(location.state.results);
      // Auto-save results
      saveResultsToDatabase(location.state.results);
    } else {
      // Redirect to upload page if no results
      navigate("/");
    }
  }, [location, navigate]);

  const saveResultsToDatabase = async (resultsData) => {
    setSaving(true);
    try {
      await saveAnalysis({
        resumeFileName: location.state?.fileName || "Resume",
        jobDescription: location.state?.jobDescription || "",
        score: resultsData.score,
        domain: resultsData.domain,
        highlights: resultsData.highlights,
        skills: resultsData.skills,
        resumeText: location.state?.resumeText || ""
      });
    } catch (error) {
      console.error("Error saving analysis:", error);
    } finally {
      setSaving(false);
    }
  };

  if (!results) {
    return (
      <div className="min-h-screen bg-white p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Analysis Results</h1>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Analyze Another
          </button>
        </div>

        {/* Score Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <ScoreCard 
            title="Match Score" 
            value={`${(results.score * 100).toFixed(1)}%`}
            color="bg-blue-500"
          />
          <ScoreCard 
            title="Domain" 
            value={results.domain}
            color="bg-purple-500"
          />
          <ScoreCard 
            title="Highlights Found" 
            value={results.highlights?.length || 0}
            color="bg-green-500"
          />
        </div>

        {/* Highlighted Sentences */}
        {results.highlights && results.highlights.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">Matching Sentences</h2>
            <div className="space-y-3">
              {results.highlights.map((item, idx) => (
                <div key={idx} className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                  <p className="text-gray-800">{item.sentence}</p>
                  <p className="text-sm text-gray-600 mt-1">Relevance: {(item.score * 100).toFixed(1)}%</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {results.skills && results.skills.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Detected Skills</h2>
            <div className="flex flex-wrap gap-2">
              {results.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
