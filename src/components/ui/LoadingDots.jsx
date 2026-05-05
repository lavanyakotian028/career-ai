export default function LoadingDots({ color = 'var(--accent)' }) {
  return (
    <span className="loading-dots" style={{ color }}>
      <span /><span /><span />
    </span>
  );
}
