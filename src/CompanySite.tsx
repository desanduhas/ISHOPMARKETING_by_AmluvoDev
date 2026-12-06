import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { useSiteMotion } from './hooks/use-site-motion';
import AmbientBackground from './components/AmbientBackground';
import BrandPromise from './components/BrandPromise';
import ProjectGallery from './components/ProjectGallery';
import SriLankaMap from './components/SriLankaMap';
import { ArrowRightIcon as ArrowRight } from '@phosphor-icons/react/ArrowRight';
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { CheckIcon as Check } from '@phosphor-icons/react/Check';
import { CaretDownIcon as CaretDown } from '@phosphor-icons/react/CaretDown';
import { CompassIcon as Compass } from '@phosphor-icons/react/Compass';
import { CopyIcon as Copy } from '@phosphor-icons/react/Copy';
import { FilmSlateIcon as FilmSlate } from '@phosphor-icons/react/FilmSlate';
import { GlobeHemisphereEastIcon as GlobeHemisphereEast } from '@phosphor-icons/react/GlobeHemisphereEast';
import { EnvelopeSimpleIcon as EnvelopeSimple } from '@phosphor-icons/react/EnvelopeSimple';
import { MapPinIcon as MapPin } from '@phosphor-icons/react/MapPin';
import { MegaphoneIcon as Megaphone } from '@phosphor-icons/react/Megaphone';
import { ListIcon as List } from '@phosphor-icons/react/List';
import { PaletteIcon as Palette } from '@phosphor-icons/react/Palette';
import { PhoneIcon as Phone } from '@phosphor-icons/react/Phone';
import { XIcon as X } from '@phosphor-icons/react/X';

const services = [
  {
    name: 'Strategy & growth',
    icon: Compass,
    items: [
      'Digital marketing strategy',
      'Marketing consultancy',
      'Campaign planning and promotional strategy',
      'Search engine optimization (SEO)',
    ],
  },
  {
    name: 'Social & digital',
    icon: GlobeHemisphereEast,
    items: [
      'Social media management',
      'Social media advertising and boosting',
      'Influencer-led promotional campaigns',
      'Influencer marketing coordination',
    ],
  },
  {
    name: 'Brand & design',
    icon: Palette,
    items: [
      'Branding and visual communication',
      'Logo design',
      'Graphic design',
      'Marketing and promotional creatives',
      'Label and packaging design',
    ],
  },
  {
    name: 'Content & production',
    icon: FilmSlate,
    items: [
      'Photography',
      'Video production',
      'Documentary production',
      'Live presenting reels',
    ],
  },
  {
    name: 'Events & activations',
    icon: Megaphone,
    items: [
      'Event marketing',
      'Promotional activations',
      'Brand engagement activities',
      'Offline promotional campaigns',
      'Physical marketing activities',
    ],
  },
];

const projects = [
  {
    id: 'devii',
    category: 'Branding',
    title: 'DEVII Ayurvedic Products',
    subtitle: 'An identity rooted in nature',
    description:
      'A brand identity inspired by Ayurvedic heritage, combining an expressive goddess motif, a peacock feather and a natural green and gold palette.',
    cover: '/res/projects/devii-brandmark.png',
    companionCover: '/res/projects/devii-identity.png',
    caseStudy: '/work/devii-ayurvedic-products/',
    gallery: [
      '/res/projects/devii-identity.png',
      '/res/projects/devii-brandmark.png',
      '/res/projects/devii-brand-story.png',
    ],
    tags: ['Brand identity', 'Logo design'],
  },
  {
    id: 'island-tea',
    category: 'Social media',
    title: 'Island Tea Co.',
    subtitle: 'A fresh take on everyday favourites',
    description:
      'Social media creatives for Island Tea Company and Ceylon Coffee Club, Dambulla, bringing their drinks and café experience to the forefront.',
    cover: '/res/projects/island-tea-oreo.png',
    caseStudy: '/work/island-tea-co/',
    gallery: [
      '/res/projects/island-tea-oreo.png',
      '/res/projects/island-tea-coffee.png',
      '/res/projects/island-tea-takeaway.png',
    ],
    tags: ['Social media', 'Creative design'],
  },
  {
    id: 'buygenuine',
    category: 'Branding',
    title: 'BuyGenuine LK',
    subtitle: 'Building a recognisable mark',
    description:
      'A visual identity that brings together a vehicle silhouette, a shield and a check mark to communicate protection and authenticity.',
    cover: '/res/projects/buygenuine-primary.png',
    gallery: [
      '/res/projects/buygenuine-primary.png',
      '/res/projects/buygenuine-stacked.png',
      '/res/projects/buygenuine-symbol.png',
      '/res/projects/buygenuine-wordmark.png',
    ],
    tags: ['Brand identity', 'Logo design'],
  },
  {
    id: 'devii-labels',
    category: 'Packaging',
    title: 'DEVII Skincare',
    subtitle: 'Tradition, thoughtfully packaged',
    description:
      'Label design for DEVII skincare products, bringing together intricate details and a consistent Ayurvedic-inspired visual language.',
    cover: '/res/projects/devii-bodywash-label.png',
    gallery: [
      '/res/projects/devii-bodywash-label.png',
      '/res/projects/devii-oil-label.png',
      '/res/projects/devii-conditioner-label.png',
      '/res/projects/devii-facialwash-label.png',
    ],
    tags: ['Label design', 'Packaging'],
  },
  {
    id: 'lbk',
    category: 'Social media',
    title: 'LBK Natural',
    subtitle: 'Everyday products, naturally presented',
    description:
      'Promotional social media creative showcasing LBK honey, ghee and traditional products.',
    cover: '/res/projects/lbk-cinnamon-honey.png',
    gallery: [
      '/res/projects/lbk-cinnamon-honey.png',
      '/res/projects/lbk-dates-honey.png',
      '/res/projects/lbk-sathpanguwa.png',
    ],
    tags: ['Social media', 'Creative design'],
  },
  {
    id: 'seedevi',
    category: 'Social media',
    title: 'Seedevi Family Restaurant',
    subtitle: 'Making the moment appetising',
    description:
      'Food-focused promotional creatives for Seedevi Family Restaurant, featuring its meals and family offers.',
    cover: '/res/projects/seedevi-roast.png',
    gallery: [
      '/res/projects/seedevi-roast.png',
      '/res/projects/seedevi-biryani.png',
      '/res/projects/seedevi-family-pack.png',
    ],
    tags: ['Social media', 'Food & beverage'],
  },
  {
    id: 'cafe89',
    category: 'Social media',
    title: 'Café 89',
    subtitle: 'A little more than coffee',
    description:
      'Warm, lifestyle-led café creatives showcasing drinks, desserts and seasonal promotions.',
    cover: '/res/projects/cafe89-brownie.png',
    gallery: [
      '/res/projects/cafe89-brownie.png',
      '/res/projects/cafe89-coffee.png',
      '/res/projects/cafe89-avocado.png',
    ],
    tags: ['Social media', 'Food & beverage'],
  },
  {
    id: 'reels',
    category: 'Production',
    title: 'Live Presenting Reels',
    subtitle: 'Stories made to be seen',
    description:
      'Presenter-led promotional videos that introduce businesses, showcase products and communicate brand stories across social media.',
    cover: '/res/projects/reel-hotel-creston.png',
    gallery: ['/res/projects/reel-hotel-creston.png', '/res/projects/reel-heritage-cars.png'],
    tags: ['Video production', 'Live presenting'],
  },
];

const team = [
  { name: 'I K S Ilangakoon', role: 'Chairman' },
  { name: 'Sanjana Prasad', role: 'Chief Executive Officer' },
  { name: 'I Y R Ilangakoon', role: 'General Manager' },
];

const faqs = [
  {
    q: 'How do I start a project?',
    a: 'Call us on 071 7000 779 or use the enquiry form to put together a short brief. A few lines about your goals and timeline are enough to get started.',
  },
  {
    q: 'What does “Always On Time” mean?',
    a: 'We agree on deadlines and launch dates at the start of a project, then plan production and delivery around them.',
  },
  {
    q: 'Which industries do you work with?',
    a: 'Our work spans food and drink, Ayurvedic and personal care products, retail, hospitality, automotive and technology. You can see examples in our portfolio.',
  },
  {
    q: 'Can you run campaigns outside Colombo?',
    a: 'Yes. From our Colombo head office and regional offices in Anuradhapura and Polonnaruwa, we coordinate field marketing, events and retail activations nationwide.',
  },
];

const companyEmail = 'info@ishopmarketing.com';
const officeLocations = [
  { city: 'Colombo', note: 'Head office · Wellawatta' },
  { city: 'Anuradhapura', note: 'Regional office' },
  { city: 'Polonnaruwa', note: 'Regional office' },
];

const filters = ['All projects', 'Branding', 'Social media', 'Packaging', 'Production'];
const navLinks = [
  ['Our work', '#work'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Locations', '#locations'],
  ['Team', '#team'],
  ['FAQ', '#faq'],
];

function App() {
  const siteRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All projects');
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null);
  const [copyError, setCopyError] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);
  useLayoutEffect(() => {
    // The browser can resolve the initial fragment once React has mounted the sections.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const handleCopy = async (key: 'phone' | 'email', value: string) => {
    window.clearTimeout(copyTimerRef.current);
    setCopiedKey(null);
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopyError(true);
    }
  };

  const closeProject = useCallback(() => setSelectedProject(null), []);
  const visibleProjects =
    filter === 'All projects' ? projects : projects.filter((project) => project.category === filter);

  useSiteMotion(siteRef, filter);

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`New project enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nCompany: ${data.get('company') || 'Not provided'}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`,
    );
    setDraftPrepared(true);
    window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div ref={siteRef} className="company-site" id="top">
      <AmbientBackground />
      <div className="page-intro" aria-hidden="true">
        <span className="page-intro-panel page-intro-panel-left" />
        <span className="page-intro-panel page-intro-panel-right" />
        <div className="page-intro-mark">
          <img src="/res/img/ism-logo-official-white.png" alt="" width="536" height="277" />
          <span>Creative thinking · Always on time</span>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress-fill" />
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !menuOpen) return;
          setMenuOpen(false);
          menuToggleRef.current?.focus();
        }}
      >
        <div className="shell header-inner">
          <a
            className="brand"
            href="#top"
            aria-label="I Shop Marketing home"
            onClick={() => setMenuOpen(false)}
          >
            <img src="/res/img/ism-logo-official-white.png" alt="iSM" />
            <span className="brand-copy">
              <strong>I Shop Marketing</strong>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
          <button
            ref={menuToggleRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <List size={22} aria-hidden="true" />}
          </button>
        </div>
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
              <ArrowUpRight size={17} />
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk
            <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-content">
            <img
              className="hero-logo"
              src="/res/img/ism-logo-official-white.png"
              width="536"
              height="277"
              alt=""
              fetchPriority="high"
            />
            <h1 id="hero-title">I Shop <span>Marketing</span></h1>
            <p>Brand strategy, design and campaigns for businesses across Sri Lanka.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#contact">
                Start your project <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="hero-work-link" href="#work">Explore our work</a>
            </div>
            <div className="hero-proof">
              <p>
                <span><strong>100+</strong> clients served</span>
                <span className="hero-proof-dot" aria-hidden="true" />
                <span><strong>250+</strong> projects completed</span>
              </p>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work" aria-labelledby="work-title">
          <div className="shell">
            <div className="section-heading work-heading">
              <h2 id="work-title">Selected work</h2>
              <p>Brand identities, packaging and campaigns made with Sri Lankan businesses.</p>
            </div>
            <div className="filter-segmented" role="group" aria-label="Filter portfolio projects">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? 'filter active' : 'filter'}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <div className="project-entry" key={project.id}>
                  <button
                    className={`project-card project-${project.id}`}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelectedProject(project);
                    }}
                  >
                    <span className={project.companionCover ? 'project-image project-image-pair' : 'project-image'}>
                      <img src={project.cover} alt="" loading="lazy" decoding="async" />
                      {project.companionCover && (
                        <img src={project.companionCover} alt="" loading="lazy" decoding="async" />
                      )}
                    </span>
                    <span className="project-meta">
                      <span>
                        <span className="project-title">{project.title}</span>
                        <span className="project-category">{project.category}</span>
                      </span>
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </span>
                  </button>
                  {project.caseStudy && (
                    <a className="text-link project-case-study" href={project.caseStudy} aria-label={`Read case study for ${project.title}`}>
                      Read case study <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-title">
          <div className="shell about-grid">
            <div className="about-content">
              <p className="section-label">About iSM</p>
              <h2 id="about-title">Based in Colombo.<br /><em>Working across Sri Lanka.</em></h2>
              <p className="lead">
                I Shop Marketing (iSM) is a marketing and creative agency founded in Colombo in 2020. We develop brand identities, produce content and run campaigns across Sri Lanka.
              </p>
              <div className="about-signature">
                <img className="signature-mark" src="/res/img/ism-logo-official-white.png" alt="" width="536" height="277" loading="lazy" />
                <strong>Always on time.</strong>
              </div>
            </div>
            <dl className="profile-stats">
              <div><dt>Established in Colombo</dt><dd>2020</dd></div>
              <div><dt>Offices in Sri Lanka</dt><dd>{officeLocations.length}</dd></div>
            </dl>
          </div>
          <div className="shell about-values">
            <div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted and recognized marketing and creative agency in Sri Lanka, empowering businesses to
                grow through innovation, strategic thinking, and meaningful brand communication.
              </p>
            </div>
            <div>
              <h3>Our Mission</h3>
              <p>
                To deliver strategic, creative, and results-oriented marketing solutions that help our clients strengthen
                their brands, connect with their audiences, and achieve their business objectives through reliable
                service and effective execution.
              </p>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services" aria-labelledby="services-title">
          <div className="shell">
            <header className="services-heading">
              <div>
                <h2 id="services-title">What we do</h2>
                <p>We plan, design and produce campaigns that run online, in print and on the ground.</p>
              </div>
              <a href="#contact" className="text-link service-cta">
                Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </header>

            <div className="service-cards">
              {services.map(({ name, icon: Icon, items }) => (
                <article key={name} className="service-card">
                  <div className="service-card-head">
                    <Icon className="service-card-icon" size={36} weight="duotone" aria-hidden="true" />
                    <h3>{name}</h3>
                  </div>
                  <ul className="service-card-items">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BrandPromise />

        <section className="locations-section section-pad" id="locations" aria-labelledby="locations-title">
          <div className="shell location-grid">
            <div>
              <h2 id="locations-title">Where to find us</h2>
              <ul className="location-list" role="list">
                {officeLocations.map((office) => (
                  <li className="location-row" key={office.city}>
                    <MapPin size={18} aria-hidden="true" />
                    <div>
                      <strong>{office.city}</strong>
                      <span>{office.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <a className="text-link gold-link" href="#contact">
                Get in touch <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <SriLankaMap />
          </div>
        </section>


        <section className="team-section section-pad" id="team" aria-labelledby="team-title">
          <div className="shell">
            <h2 id="team-title">Leadership team</h2>
            <ul className="team-grid" role="list">
              {team.map((person) => (
                <li className="team-card" key={person.name}>
                  <h3>{person.name}</h3>
                  <span>{person.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
          <div className="shell faq-layout">
            <h2 id="faq-title">Frequently asked questions</h2>

            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div className={`faq-item${openFaq === idx ? ' open' : ''}`} key={faq.q}>
                  <h3>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      aria-expanded={openFaq === idx}
                      aria-controls={`faq-answer-${idx}`}
                    >
                      <span>{faq.q}</span>
                      <CaretDown size={19} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`faq-answer-${idx}`} className="faq-collapse" aria-hidden={openFaq !== idx}>
                    <div className="faq-collapse-inner">
                      <div className="faq-answer">{faq.a}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="faq-contact">
              Still have a question?
              <a href="#contact" className="text-link">
                Get in touch <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CONTACT SECTION (Direct Channels + Form)                     */}
        {/* ============================================================ */}
        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-copy">
              <h2 id="contact-title">Tell us about <em>your project.</em></h2>
              <p>
                Share what you’re planning, what you need and when you’d like to get started.
              </p>
              <div className="contact-details">
                <div className="contact-detail-card">
                  <Phone size={17} />
                  <a href="tel:0717000779" className="contact-detail-main">
                    <small>PHONE</small>
                    <span>071 7000 779</span>
                  </a>
                  <div className="contact-detail-actions">
                    <button
                      type="button"
                      className={`copy-pill-btn${copiedKey === 'phone' ? ' is-copied' : ''}`}
                      onClick={() => handleCopy('phone', '071 7000 779')}
                      aria-label="Copy phone number"
                    >
                      {copiedKey === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
                <div className="contact-detail-card">
                  <EnvelopeSimple size={17} />
                  <a href={`mailto:${companyEmail}`} className="contact-detail-main">
                    <small>COMPANY EMAIL</small>
                    <span>{companyEmail}</span>
                  </a>
                  <div className="contact-detail-actions">
                    <button
                      type="button"
                      className={`copy-pill-btn${copiedKey === 'email' ? ' is-copied' : ''}`}
                      onClick={() => handleCopy('email', companyEmail)}
                      aria-label="Copy company email"
                    >
                      {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
                <div className="contact-detail-card">
                  <MapPin size={17} />
                  <span className="contact-detail-main">
                    <small>HEADQUARTERS</small>
                    <span>
                      No 33, Collingwood Place, Wellawatta,
                      <br />
                      Colombo 06, Sri Lanka
                    </span>
                  </span>
                </div>
              </div>
              {copyError && (
                <p className="copy-status" role="status">Couldn’t copy. Select the number or address to copy it.</p>
              )}
              <div className="other-contacts">
                Direct telephone lines:{' '}
                <a href="tel:0773482002">077 348 2002</a> · <a href="tel:0767772002">076 777 2002</a> ·{' '}
                <a href="tel:0112582002">011 258 2002</a>
                <br />
                <a href="mailto:info@ishopmarketing.lk">info@ishopmarketing.lk</a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContact}>
              <h3 className="form-heading">Project enquiry</h3>
              <div className="form-grid">
                <label>
                  Your name{' '}
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Kasun Perera"
                    required
                  />
                </label>
                <label>
                  Company / brand{' '}
                  <input
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Optional"
                  />
                </label>
                <label>
                  Email address{' '}
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.lk"
                    required
                  />
                </label>
                <label>
                  Phone number{' '}
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Optional"
                  />
                </label>
              </div>
              <label>
                What do you need help with?{' '}
                <select name="service" defaultValue="" required>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.name} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                  <option>Ongoing marketing support</option>
                  <option value="Other">Something else</option>
                </select>
              </label>
              <label>
                Tell us about your project{' '}
                <textarea
                  name="message"
                  rows={4}
                  placeholder="A few lines about what you’d like to achieve"
                  required
                />
              </label>
              <button className="button button-gold form-submit" type="submit">
                Open email draft <ArrowUpRight size={17} aria-hidden="true" />
              </button>
              {draftPrepared ? (
                <p className="form-feedback" role="status">
                  Finish sending the draft in your email app. You can also email{' '}
                  <a href={`mailto:${companyEmail}`}>{companyEmail}</a>.
                </p>
              ) : (
                <p className="form-note">
                  This prepares a draft in your email app for you to send.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-top">
            <div>
              <a className="brand footer-brand" href="#top">
                <img src="/res/img/ism-logo-official-white.png" alt="" />
                <span className="brand-copy">
                  <strong>I SHOP MARKETING</strong>
                  <small>ALWAYS ON TIME</small>
                </span>
              </a>
              <p className="footer-description">Marketing and creative agency based in Colombo, Sri Lanka.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
              <span className="footer-label">Explore</span>
              <div className="footer-links">
                {navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              </div>
            </nav>
            <div className="footer-contact">
              <span className="footer-label">Contact</span>
              <div className="footer-links">
                <a href="tel:0717000779">071 7000 779</a>
                <a href={`mailto:${companyEmail}`}>{companyEmail}</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} I Shop Marketing (Pvt) Ltd</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectGallery
          key={selectedProject.id}
          project={selectedProject}
          onClose={closeProject}
          returnFocus={triggerRef.current}
        />
      )}
    </div>
  );
}

export default App;
