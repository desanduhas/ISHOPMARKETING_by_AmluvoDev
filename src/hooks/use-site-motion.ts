import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Keep scroll work outside React rendering, and cleanly revert on unmount. */
export function useSiteMotion(rootRef: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    let refreshFrame = 0;
    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root);

      // Both reflections follow the same document progress, including on touch screens.
      const ribbon = select('.ambient-ribbon');
      const reflection = select('.ambient-reflection');
      const light = gsap.timeline({
        defaults: { duration: 1, ease: 'sine.inOut' },
        scrollTrigger: { start: 0, end: 'max', scrub: 0.55 },
      });
      const poses = [
        { x: 4, y: -3, turn: 4, glow: .62 },
        { x: -4, y: 4, turn: -12, glow: .26 },
        { x: 3, y: -2, turn: 8, glow: .74 },
        { x: -2, y: 3, turn: -3, glow: .38 },
      ];
      poses.forEach(({ x, y, turn, glow }, index) => {
        light.to(ribbon, { xPercent: x, yPercent: y, rotation: turn }, index);
        light.to(reflection, { xPercent: -x, yPercent: -y, rotation: -turn, opacity: glow }, index);
      });

      const progress = select('.scroll-progress-fill');
      gsap.fromTo(
        progress,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
        },
      );

      gsap.from(select('.hero-content'), {
        y: 10,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Bring the portfolio into frame as one group so filtering can replace its cards.
      gsap.fromTo(select('.project-grid'), { y: 34 }, {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: select('.filter-segmented')[0],
          start: 'bottom 98%',
          end: 'bottom 55%',
          scrub: 0.36,
        },
      });

      select('.video-reel-content, .statement-inner').forEach((content: HTMLElement) => {
        gsap.from(content.children, {
          y: 18,
          opacity: 0.75,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: { trigger: content, start: 'top 90%', once: true },
          clearProps: 'transform,opacity',
        });
      });

      // Separate the film and its foreground copy as the frame crosses the viewport.
      const film = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: select('.video-reel-section')[0],
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
      film
        .fromTo(select('.video-reel-bg'), { yPercent: -3, scale: 1.12 }, { yPercent: 3, scale: 1.035 }, 0)
        .fromTo(select('.video-reel-content'), { y: 16 }, { y: -16 }, 0);

      gsap.fromTo(select('.statement-inner'), { y: 18 }, {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: select('.statement')[0],
          start: 'top bottom',
          end: 'top 45%',
          scrub: 0.4,
        },
      });

      select('.section-pad h2').forEach((heading: HTMLElement) => {
        gsap.from(heading, {
          y: 14,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
          clearProps: 'transform',
        });
      });

      select('.service-card, .team-card, .location-row').forEach(
        (item: HTMLElement, index: number) => {
          gsap.from(item, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            delay: (index % 4) * 0.05,
            scrollTrigger: { trigger: item, start: 'top 95%', once: true },
            clearProps: 'transform,opacity',
          });
        },
      );
    });

    const layout = new ResizeObserver(refresh);
    layout.observe(root);
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted) refresh();
    });
    refresh();
    return () => {
      mounted = false;
      cancelAnimationFrame(refreshFrame);
      layout.disconnect();
      media.revert();
    };
  }, [rootRef]);
}
