import { useId, useLayoutEffect, useRef } from 'react';
import mapData from './srilanka_map_path.json';
import './sri-lanka-map.css';

const plot = { x: -10, y: 20, width: 410, height: 455 };

const offices = [
  { name: 'Anuradhapura', label: [121, 186], elbow: 137, align: 'end' },
  { name: 'Polonnaruwa', label: [279, 226], elbow: 255, align: 'start' },
  { name: 'Colombo', label: [115, 371], elbow: 96, align: 'start', headOffice: true },
] as const;

export default function SriLankaMap() {
  const mapRef = useRef<HTMLElement>(null);
  const id = useId();
  const landId = `${id}-land`;
  const dotsId = `${id}-dots`;
  const glowId = `${id}-glow`;
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  const [cx, cy] = mapData.cities.Colombo;
  const [ax, ay] = mapData.cities.Anuradhapura;
  const [px, py] = mapData.cities.Polonnaruwa;

  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.24) return;
      map.classList.add('sl-map-revealed');
      observer.disconnect();
    }, { threshold: 0.24 });

    map.classList.add('sl-map-awaiting-reveal');
    observer.observe(map);
    return () => {
      observer.disconnect();
      map.classList.remove('sl-map-awaiting-reveal', 'sl-map-revealed');
    };
  }, []);

  return (
    <figure ref={mapRef} className="sl-map-container">
      <div className="sl-map-plot">
        <svg
          className="sl-map-svg"
          viewBox={`${plot.x} ${plot.y} ${plot.width} ${plot.height}`}
          width={plot.width}
          height={plot.height}
          role="img"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
        >
          <title id={titleId}>I Shop Marketing offices in Sri Lanka</title>
          <desc id={descriptionId}>
            The head office is in Colombo. Regional offices are marked in Anuradhapura and Polonnaruwa.
          </desc>

          <defs>
            <radialGradient id={glowId} cx="50%" cy="52%" r="50%">
              <stop offset="0%" stopColor="#c5a059" stopOpacity="0.14" />
              <stop offset="65%" stopColor="#c5a059" stopOpacity="0.03" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={landId} x1="0%" y1="0%" x2="70%" y2="100%">
              <stop stopColor="#211f18" />
              <stop offset="100%" stopColor="#141511" />
            </linearGradient>
            <pattern id={dotsId} width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.7" fill="#e6c784" opacity="0.22" />
            </pattern>
          </defs>

          <ellipse cx="195" cy="255" rx="155" ry="200" fill={`url(#${glowId})`} />

          <path className="sl-island-fill" d={mapData.path} fill={`url(#${landId})`} />
          <path d={mapData.path} fill={`url(#${dotsId})`} />
          <path className="sl-island-outline" d={mapData.path} pathLength={1} />

          {/* Subtle connecting network curves */}
          <path className="sl-map-route" d={`M ${cx} ${cy} Q 100 272 ${ax} ${ay}`} />
          <path className="sl-map-route" d={`M ${ax} ${ay} Q 198 206 ${px} ${py}`} />
          <path className="sl-map-route" d={`M ${cx} ${cy} Q 186 306 ${px} ${py}`} />

          {offices.map((office, index) => {
            const [x, y] = mapData.cities[office.name];
            const [labelX, labelY] = office.label;
            const lineEnd = labelX + (office.align === 'end' ? 8 : -8);
            const isHeadOffice = 'headOffice' in office;

            return (
              <g
                key={office.name}
                className={isHeadOffice ? 'sl-map-marker is-head-office' : 'sl-map-marker'}
                data-reveal-order={index}
              >
                <path
                  className="sl-map-leader"
                  d={`M ${x} ${y} L ${office.elbow} ${labelY} H ${lineEnd}`}
                  pathLength={1}
                />
                <g className="sl-map-pin-body">
                  <circle className="sl-map-pulse" cx={x} cy={y} r={isHeadOffice ? 16 : 13} />
                  <circle className="sl-map-pin-ring" cx={x} cy={y} r={isHeadOffice ? 8 : 6.5} />
                  <circle className="sl-map-pin" cx={x} cy={y} r={isHeadOffice ? 4.2 : 3.2} />
                </g>
              </g>
            );
          })}
        </svg>

        <div className="sl-map-labels" aria-hidden="true">
          {offices.map((office, index) => {
            const [x, y] = office.label;
            return (
              <span
                key={office.name}
                className={`sl-map-label align-${office.align}`}
                data-reveal-order={index}
                style={{
                  left: `${((x - plot.x) / plot.width) * 100}%`,
                  top: `${((y - plot.y) / plot.height) * 100}%`,
                }}
              >
                {office.name}
                {'headOffice' in office && <small>Head Office</small>}
              </span>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
