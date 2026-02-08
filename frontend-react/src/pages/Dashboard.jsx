import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ScoreCard from "../components/ScoreCard";
import SkillMatchCard from "../components/SkillMatchCard";
import DomainBadge from "../components/DomainBadge";
import { getAllAnalyses, deleteAnalysis, deleteMultiple } from "../api/analysis";

export default function Dashboard() {
  const navigate = useNavigate();
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadAnalyses();
  }, []);

  const loadAnalyses = async () => {
    try {
      const data = await getAllAnalyses();
      if (data.success) {
        setAnalyses(data.analyses);
      }
    } catch (error) {
      console.error("Error loading analyses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAnalysis = (id) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedIds.size === analyses.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(analyses.map(a => a._id)));
    }
  };

  const handleDelete = async () => {
    if (selectedIds.size === 0) return;

    if (!window.confirm(`Delete ${selectedIds.size} analysis/analyses?`)) {
      return;
    }

    setDeleting(true);
    try {
      if (selectedIds.size === 1) {
        const id = Array.from(selectedIds)[0];
        await deleteAnalysis(id);
      } else {
        await deleteMultiple(Array.from(selectedIds));
      }
      setSelectedIds(new Set());
      loadAnalyses();
    } catch (error) {
      console.error("Error deleting analyses:", error);
      alert("Error deleting analyses");
    } finally {
      setDeleting(false);
    }
  };

  const handleViewAnalysis = (analysis) => {
    navigate("/results", { 
      state: { 
        results: {
          score: analysis.score,
          domain: analysis.domain,
          highlights: analysis.highlights,
          skills: analysis.skills
        },
        fileName: analysis.resumeFileName,
        jobDescription: analysis.jobDescription
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Analysis History</h1>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          New Analysis
        </button>
      </div>

      {loading ? (
        <div className="text-center text-gray-600">Loading...</div>
      ) : analyses.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600 text-lg mb-4">No analyses yet</p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Start New Analysis
          </button>
        </div>
      ) : (
        <>
          {/* Selection Controls */}
          {analyses.length > 0 && (
            <div className="bg-white rounded-lg shadow p-4 mb-4 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === analyses.length && analyses.length > 0}
                    onChange={handleSelectAll}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <span className="text-gray-700">Select All ({selectedIds.size}/{analyses.length})</span>
                </label>
              </div>
              {selectedIds.size > 0 && (
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className={`px-4 py-2 rounded text-white font-semibold transition ${
                    deleting
                      ? "bg-red-400 cursor-not-allowed"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {deleting ? "Deleting..." : `Delete Selected (${selectedIds.size})`}
                </button>
              )}
            </div>
          )}

          {/* Analyses List */}
          <div className="grid grid-cols-1 gap-4">
            {analyses.map((analysis) => (
              <div
                key={analysis._id}
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(analysis._id)}
                    onChange={() => handleSelectAnalysis(analysis._id)}
                    className="w-5 h-5 mt-1 cursor-pointer"
                  />
                  <div className="flex-1 cursor-pointer" onClick={() => handleViewAnalysis(analysis)}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{analysis.resumeFileName}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(analysis.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <DomainBadge label={analysis.domain} />
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                          {(analysis.score * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 line-clamp-2 mb-3">{analysis.jobDescription}</p>
                    <div className="flex gap-4">
                      {analysis.skills && analysis.skills.length > 0 && (
                        <div className="flex gap-2">
                          {analysis.skills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                              {skill}
                            </span>
                          ))}
                          {analysis.skills.length > 3 && (
                            <span className="text-xs text-gray-600">+{analysis.skills.length - 3} more</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
