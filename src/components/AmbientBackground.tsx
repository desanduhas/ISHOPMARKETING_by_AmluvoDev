import './ambient-background.css';

/** A shared light field behind the full page. Scroll motion is handled by useSiteMotion. */
export default function AmbientBackground() {
  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-ribbon" />
      <div className="ambient-reflection" />
    </div>
  );
}
