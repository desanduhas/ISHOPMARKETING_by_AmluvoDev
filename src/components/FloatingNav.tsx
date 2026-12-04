import { useEffect, useState } from 'react';
import { BriefcaseIcon as Briefcase } from '@phosphor-icons/react/Briefcase';
import { ClockIcon as Clock } from '@phosphor-icons/react/Clock';
import { CompassIcon as Compass } from '@phosphor-icons/react/Compass';
import { QuestionIcon as Question } from '@phosphor-icons/react/Question';
import { HouseIcon as House } from '@phosphor-icons/react/House';
import { MapPinIcon as MapPin } from '@phosphor-icons/react/MapPin';
import { MegaphoneIcon as Megaphone } from '@phosphor-icons/react/Megaphone';
import { PaperPlaneTiltIcon as PaperPlaneTilt } from '@phosphor-icons/react/PaperPlaneTilt';
import { UsersIcon as Users } from '@phosphor-icons/react/Users';
import './floating-nav.css';

const items = [
  { id: 'top', label: 'Home', icon: House },
  { id: 'about', label: 'About', icon: Compass },
  { id: 'services', label: 'Services', icon: Megaphone },
  { id: 'process', label: 'Process', icon: Clock },
  { id: 'work', label: 'Our work', icon: Briefcase },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'faq', label: 'FAQ', icon: Question },
  { id: 'contact', label: 'Contact', icon: PaperPlaneTilt },
];

export default function FloatingNav({ hidden = false }: { hidden?: boolean }) {
  const [pastIntro, setPastIntro] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  const [active, setActive] = useState('top');
  const visible = pastIntro && !overFooter && !hidden;

  useEffect(() => {
    let frame = 0;
    const sections = items.map((item) => ({ id: item.id, element: document.getElementById(item.id) }));
    const footer = document.querySelector('footer');

    const update = () => {
      frame = 0;
      setPastIntro(window.scrollY > 360);
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setOverFooter(rect.top < window.innerHeight - 60);
      }
      const marker = Math.min(window.innerHeight * 0.35, 240);
      let current = 'top';
      let nearest = -Infinity;
      for (const section of sections) {
        if (!section.element) continue;
        const top = section.element.getBoundingClientRect().top;
        if (top <= marker && top > nearest) {
          current = section.id;
          nearest = top;
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <nav
      className={`floating-nav${visible ? ' is-visible' : ''}`}
      aria-label="Quick navigation"
      aria-hidden={!visible}
      inert={!visible}
    >
      {items.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          className="floating-nav-link"
          href={`#${id}`}
          aria-label={label}
          aria-current={active === id ? 'location' : undefined}
          tabIndex={visible ? 0 : -1}
        >
          <Icon size={20} aria-hidden="true" />
          <span className="floating-nav-tooltip" aria-hidden="true">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
