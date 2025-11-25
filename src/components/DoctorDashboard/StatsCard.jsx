export default function StatsCard({ title, value, color }) {
  return (
    <div className="col-md-4">
      <div className={`card shadow-sm border-left-${color} p-3`}>
        <h6 className="text-muted">{title}</h6>
        <h3 className={`text-${color}`}>{value}</h3>
      </div>
    </div>
  );
}
