import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionDetails = [
  ['#work', '.work-heading > p, .filter-segmented'],
  ['#about', '.lead, .about-signature, .profile-stats > div, .about-values > div'],
  ['#services', '.services-heading p, .service-cta, .service-card'],
  ['.video-reel-content', ':scope > *'],
  ['.statement-inner', ':scope > *'],
  ['#locations', '.location-row, .gold-link'],
  ['#team', '.team-card'],
  ['#faq', '.faq-item, .faq-contact'],
  ['#contact', '.contact-copy > p:first-of-type, .contact-detail-card, .other-contacts, .contact-form'],
  ['.site-footer', '.footer-top > div, .footer-nav, .footer-bottom'],
];

function observeScrollAppearance(elements: Iterable<HTMLElement>) {
  if (typeof IntersectionObserver === 'undefined') return;
  const targets: HTMLElement[] = [];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting || target.getAttribute('data-scroll-appear') !== 'waiting') return;
      target.setAttribute('data-scroll-appear', 'entered');
      observer.unobserve(target);
    });
  });
  const showFocusedElement = (event: FocusEvent) => {
    const element = event.currentTarget as HTMLElement;
    element.removeAttribute('data-scroll-appear');
    observer.unobserve(element);
  };

  // Content in the initial viewport, including on a deep link, is already visible.
  Array.from(elements).forEach((element, index) => {
    const { top, bottom } = element.getBoundingClientRect();
    if (bottom > 0 && top < window.innerHeight) return;
    targets.push(element);
    element.setAttribute('data-scroll-appear', 'waiting');
    element.style.setProperty('--scroll-appear-delay', `${(index % 4) * 45}ms`);
    element.addEventListener('focusin', showFocusedElement, { once: true });
    observer.observe(element);
  });

  return () => {
    observer.disconnect();
    targets.forEach((element) => {
      element.removeAttribute('data-scroll-appear');
      element.style.removeProperty('--scroll-appear-delay');
      element.removeEventListener('focusin', showFocusedElement);
    });
  };
}

/** Keep scroll work outside React rendering, and cleanly revert on unmount. */
export function useSiteMotion(rootRef: RefObject<HTMLDivElement | null>, projectFilter: string) {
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

      gsap.from(select('.hero-content > *'), {
        y: 10,
        duration: 0.62,
        stagger: 0.055,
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

      // Move the map artwork and labels together, using the stationary figure for scroll measurements.
      gsap.fromTo(select('#locations .sl-map-plot'), { y: 28, scale: 0.98 }, {
        y: -18,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: select('#locations .sl-map-container')[0],
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.55,
        },
      });

      const appearTargets = Array.from(root.querySelectorAll<HTMLElement>('.section-pad h2'));
      sectionDetails.forEach(([sectionSelector, detailSelector]) => {
        const section = root.querySelector(sectionSelector);
        if (section) appearTargets.push(...section.querySelectorAll<HTMLElement>(detailSelector));
      });
      return observeScrollAppearance(appearTargets);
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

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () =>
      observeScrollAppearance(root.querySelectorAll<HTMLElement>('.project-entry')),
    );
    return () => media.revert();
  }, [rootRef, projectFilter]);
}
