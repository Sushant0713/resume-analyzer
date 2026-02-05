export default function SkillMatchCard({ skill, score }) {
  return (
    <div className="border p-4 rounded-xl shadow-sm bg-white">
      <div className="flex items-center justify-between">
        <span className="font-medium">{skill}</span>
        <span className="font-bold text-blue-600">{score}%</span>
      </div>
    </div>
  );
}
