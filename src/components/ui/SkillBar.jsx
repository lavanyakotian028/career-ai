export default function SkillBar({ label, value, color }) {
  const barColor = color
    || (value >= 75 ? 'var(--success)' : value >= 50 ? 'var(--warning)' : 'var(--accent)');
  return (
    <div className="skill-bar">
      <div className="skill-bar-label">
        <span>{label}</span>
        <span style={{ fontWeight: 500 }}>{value}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${value}%`, background: barColor }} />
      </div>
    </div>
  );
}
