export default function ProgressBar({ label, value, max, tone = 'primary' }) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="glass-card progress-card">
      <div className="row-between">
        <strong>{label}</strong>
        <span>{percent.toFixed(0)}%</span>
      </div>
      <div className="progress-track">
        <div className={`progress-fill ${tone}`} style={{ width: `${percent}%` }} />
      </div>
      <small className="muted">{value} / {max}</small>
    </div>
  );
}
