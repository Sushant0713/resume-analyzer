export default function ScoreCard({ title, value, color = "bg-blue-500" }) {
  return (
    <div className={`${color} rounded-lg shadow-lg p-6 text-white`}>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}
