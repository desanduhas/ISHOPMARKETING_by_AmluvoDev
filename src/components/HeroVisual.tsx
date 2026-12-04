import React, { useState, useRef } from 'react';
import './hero-visual.css';

export default function HeroVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setTilt({
      x: -((y - centerY) / centerY) * 4,
      y: ((x - centerX) / centerX) * 5,
    });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={containerRef}
      className="hero-visual-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="I Shop Marketing — Always on time"
    >
      <div
        className="kinetic-emblem-stage"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="emblem-ambient-aura" aria-hidden="true" />

        <div className="emblem-celestial-orbits" aria-hidden="true">
          <div className="orbit-ring-outer">
            <span className="orbit-node node-n" />
            <span className="orbit-node node-e" />
            <span className="orbit-node node-s" />
            <span className="orbit-node node-w" />
          </div>
          <div className="orbit-ring-mid" />
          <div className="orbit-ring-inner">
            <span className="orbit-bead" />
          </div>
        </div>

        <div className="emblem-core-wrapper">
          <div className="emblem-logo-container">
            <img
              src="/res/img/ism-logo-official-white.png"
              alt="I Shop Marketing (Pvt) Ltd"
              className="emblem-logo-image"
            />
          </div>

          <p className="emblem-slogan">
            <em>Always on time.</em>
          </p>

          <div className="emblem-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-diamond">✦</span>
            <span className="divider-line" />
          </div>

          <div className="emblem-pillars">
            <span>STRATEGY</span>
            <span aria-hidden="true">·</span>
            <span>CREATIVE</span>
            <span aria-hidden="true">·</span>
            <span>PERFORMANCE</span>
          </div>

          <div className="emblem-provenance">COLOMBO, SRI LANKA · EST. 2020</div>
        </div>
      </div>
    </div>
  );
}
