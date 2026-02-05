import { useState, useEffect } from "react";
import ScoreCard from "../components/ScoreCard";
import SkillMatchCard from "../components/SkillMatchCard";
import DomainBadge from "../components/DomainBadge";

export default function Dashboard() {
  const [profile, setProfile] = useState({
    name: "Unknown Candidate",
    email: "N/A",
    phone: "N/A",
    score: 0,
    domains: [],
    matchedSkills: [],
    missingSkills: [],
  });

  useEffect(() => {
    // Later: Load from API after uploading
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Resume Dashboard</h1>

      {/* Top Score Section */}
      <ScoreCard score={profile.score} />

      {/* Domain Tags */}
      <div className="mt-6 flex flex-wrap gap-3">
        {profile.domains.map((d, i) => (
          <DomainBadge key={i} label={d} />
        ))}
      </div>

      {/* Skill Matches */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <SkillMatchCard title="Matched Skills" list={profile.matchedSkills} type="success" />
        <SkillMatchCard title="Missing Skills" list={profile.missingSkills} type="danger" />
      </div>
    </div>
  );
}
