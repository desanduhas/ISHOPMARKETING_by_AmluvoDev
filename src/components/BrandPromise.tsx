import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { SparkleIcon as Sparkle } from '@phosphor-icons/react/Sparkle';

const filmSource = '/res/img/videopalyback.mp4';

function startVideo(video: HTMLVideoElement) {
  if (!video.getAttribute('src')) video.src = filmSource;
  // Some browsers block background playback. The poster stays visible until playback starts.
  void video.play().catch(() => {});
}

export default function BrandPromise() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const updatePlayback = () => {
      if (inView && !reducedMotion.matches && !document.hidden) startVideo(video);
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.22;
      updatePlayback();
    }, { threshold: 0.22 });

    observer.observe(section);
    reducedMotion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <>
      <section id="philosophy" className="video-reel-section" aria-labelledby="philosophy-title" ref={sectionRef}>
        <video
          ref={videoRef}
          className="video-reel-bg"
          poster="/res/img/ism-sri-lanka-poster.jpg"
          preload="none"
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="video-reel-content shell">
          <p className="video-reel-badge">
            <Sparkle size={13} aria-hidden="true" />
            Philosophy in action
          </p>
          <h2 id="philosophy-title">“Always On Time.<br /><em>Precision In Every Execution.”</em></h2>
          <p className="video-reel-description">
            From Colombo to Anuradhapura and Polonnaruwa, we help brands make an impact across Sri Lanka.
          </p>
          <a href="#contact" className="button button-gold">
            Commission your campaign <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="statement" aria-labelledby="promise-title">
        <div className="shell statement-inner">
          <p>Our promise</p>
          <h2 id="promise-title">Good work. Good people.<br /><em>Always on time.</em></h2>
          <a href="#contact" className="text-link">
            Let’s create something <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
