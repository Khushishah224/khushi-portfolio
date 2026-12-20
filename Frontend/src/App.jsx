import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Download,
  Mail,
  Menu,
  Moon,
  Search,
  Send,
  Sun,
  X,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import resumePdf from './assets/media/Khushi_Shah_Resume_15_12_2026.pdf';
import CommandPalette from './CommandPalette';
import { achievements, certifications, education, experience, profile, projects, skillGroups } from './data';

const sectionLinks = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];
const trackedSectionIds = ['home', 'about', 'experience', 'work', 'skills', 'education', 'certifications', 'achievements', 'contact'];

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual visual-${project.visual}`} style={{ '--accent': project.accent }}>
      {project.visual === 'orbit' && (
        <>
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="orbit-core">AI</div>
          <div className="signal-chip">Mood: Balanced</div>
        </>
      )}
      {project.visual === 'shelf' && (
        <div className="book-shelf">
          {[72, 118, 92, 136, 82].map((height, index) => (
            <span key={height} style={{ height, '--i': index }} />
          ))}
        </div>
      )}
      {project.visual === 'grid' && (
        <div className="vision-frame">
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
          <div className="measure-line">124.8 mm</div>
          <div className="vision-object" />
        </div>
      )}
      {project.visual === 'tree' && (
        <div className="tree-preview" aria-hidden="true">
          <div className="tree-toolbar">
            <span><i /> TREE.TRACE</span>
            <span className="tree-operation">INSERT 54</span>
          </div>
          <div className="tree-diagram">
            <svg className="tree-branches" viewBox="0 0 360 200" preserveAspectRatio="none">
              <path d="M180 24 L88 96 M180 24 L272 96 M88 104 L32 168 M88 104 L144 168 M272 104 L216 168 M272 104 L328 168" />
            </svg>
            <span className="tree-node node-root">42</span>
            <span className="tree-node node-left">18</span>
            <span className="tree-node node-right">67</span>
            <span className="tree-node node-left-2">9</span>
            <span className="tree-node node-left-3">27</span>
            <span className="tree-node node-right-2 node-inserted">54</span>
            <span className="tree-node node-right-3">81</span>
          </div>
          <div className="tree-traversal">
            <span>INORDER</span>
            <strong>9 <i /> 18 <i /> 27 <i /> 42 <i /> 54 <i /> 67 <i /> 81</strong>
          </div>
        </div>
      )}
    </div>
  );
}

function BrandIcon({ name }) {
  const Icon = name === 'linkedin' ? FaLinkedinIn : FaGithub;
  return <Icon className="brand-icon" aria-hidden="true" focusable="false" />;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [progress, setProgress] = useState(0);
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactState, setContactState] = useState('idle');
  const [toast, setToast] = useState('');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const toastTimeoutRef = useRef(null);
  const projectTriggerRef = useRef(null);
  const projectCloseRef = useRef(null);
  const projectModalRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    let frameId = 0;
    let maxScroll = 0;
    let sectionObserver;
    const updateProgress = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        setProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0);
      });
    };
    const updateScrollRange = () => {
      const nextMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (nextMaxScroll === maxScroll) return;
      maxScroll = nextMaxScroll;
      updateProgress();
    };
    const observeActiveSection = () => {
      sectionObserver?.disconnect();
      const activationLine = Math.min(220, Math.max(0, window.innerHeight - 1));
      const bottomInset = Math.max(0, window.innerHeight - activationLine - 1);
      let isInitialObservation = true;
      sectionObserver = new IntersectionObserver((entries) => {
        const bySectionOrder = (first, second) =>
          trackedSectionIds.indexOf(first.target.id) - trackedSectionIds.indexOf(second.target.id);
        const activeEntry = entries.filter((entry) => entry.isIntersecting).sort(bySectionOrder).pop();
        if (activeEntry) {
          setActiveSection(activeEntry.target.id);
        } else if (isInitialObservation) {
          const currentEntry = entries
            .filter((entry) => entry.boundingClientRect.top <= activationLine)
            .sort(bySectionOrder)
            .pop();
          setActiveSection(currentEntry?.target.id ?? 'home');
        }
        isInitialObservation = false;
      }, {
        rootMargin: `-${activationLine}px 0px -${bottomInset}px 0px`,
        threshold: 0,
      });
      trackedSectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
      });
    };
    const onResize = () => {
      updateScrollRange();
      observeActiveSection();
    };
    const resizeObserver = new ResizeObserver(updateScrollRange);
    resizeObserver.observe(document.body);
    updateScrollRange();
    observeActiveSection();
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      sectionObserver?.disconnect();
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject || commandPaletteOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, commandPaletteOpen]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    projectCloseRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key !== 'Tab' || !projectModalRef.current) return;
      const focusable = projectModalRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      projectTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMenuOpen(false);
        setCommandPaletteOpen((isOpen) => !isOpen);
      } else if (event.key === 'Escape') {
        setCommandPaletteOpen(false);
        setMenuOpen(false);
        if (selectedProject) setSelectedProject(null);
      }
    };
    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, [selectedProject]);

  useEffect(() => () => window.clearTimeout(toastTimeoutRef.current), []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const closeCommandPalette = () => {
    setCommandPaletteOpen(false);
    if (!selectedProject) document.body.style.overflow = '';
    setMenuOpen(false);
  };

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = window.setTimeout(() => setToast(''), 3200);
  };

  const handleContact = (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const subject = String(form.get('subject') || '').trim();
    const message = String(form.get('message') || '').trim();
    if (!name || !email || !subject || !message) {
      showToast('Please complete all contact fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.');
      return;
    }
    setContactState('loading');
    window.setTimeout(() => {
      setContactState('success');
      formElement.reset();
    }, 900);
  };

  const filters = ['All', 'Full Stack', 'AI / ML', 'Data Science', 'Computer Vision'];
  const filteredProjects =
    projectFilter === 'All' ? projects : projects.filter((project) => project.category === projectFilter);

  return (
    <MotionConfig reducedMotion="user">
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} aria-hidden="true" />
      <header className="nav-shell">
        <nav className="nav container" aria-label="Primary navigation">
          <button className="wordmark" onClick={() => scrollTo('home')} aria-label="Back to top">
            <span>KS</span>
            <span className="wordmark-dot" />
          </button>

          <div className="nav-links">
            {sectionLinks.map(([id, label]) => (
              <button
                key={id}
                className={activeSection === id ? 'active' : ''}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="command-trigger icon-button"
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCommandPaletteOpen(true);
              }}
              aria-label="Open command palette"
            >
              <Search size={16} aria-hidden="true" />
              <span className="command-trigger-label">Search</span>
              <kbd className="command-trigger-shortcut">Ctrl K</kbd>
            </button>
            <button
              className="icon-button theme-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <a className="resume-button" href={resumePdf} download="Khushi_Shah_Resume_15_12_2026.pdf">
              Resume <Download size={15} />
            </a>
            <button
              className="icon-button menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {sectionLinks.map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)}>
                <span>{label}</span>
                <ArrowUpRight size={18} />
              </button>
            ))}
            <a className="mobile-resume-link" href={resumePdf} target="_blank" rel="noopener noreferrer">
              <span>View resume</span>
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-grid container">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="eyebrow"><span /> Full Stack Developer · M.Tech Data Science</div>
              <h1>
                Building software.
                <br />
                <em>Exploring data.</em>
              </h1>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => scrollTo('work')}>
                  Explore my work <ArrowDown size={17} />
                </button>
                <a className="text-button" href={resumePdf} target="_blank" rel="noopener noreferrer">
                  View resume <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-meta">
                <div>
                  <span className="status-dot" />
                  {profile.availability}
                </div>
                <div>{profile.degree}</div>
              </div>
            </motion.div>

            <motion.div
              className="hero-art"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-art-grid" />
              <div className="hero-visual" role="img" aria-label="Abstract data visualization representing a path from software engineering to data science">
                <span className="visual-index">FIELD NOTE <b>01</b></span>
                <div className="hero-orbit hero-orbit-a" />
                <div className="hero-orbit hero-orbit-b" />
                <svg className="hero-connections" viewBox="0 0 480 440" aria-hidden="true">
                  <path d="M63 295C115 231 127 138 206 103s134 12 191-44M46 177c73 50 90 166 188 197s125-8 192 24" />
                  <path d="M76 78c60 40 95 92 137 113s100 21 179 89" />
                  <circle cx="63" cy="295" r="4" />
                  <circle cx="206" cy="103" r="4" />
                  <circle cx="397" cy="59" r="4" />
                  <circle cx="234" cy="374" r="4" />
                  <circle cx="426" cy="398" r="4" />
                  <circle cx="76" cy="78" r="4" />
                  <circle cx="392" cy="280" r="4" />
                </svg>
                <div className="data-core">
                  <span className="core-orbit" />
                  <span className="core-monogram">DS</span>
                  <span className="core-caption">DATA <i /> INSIGHT</span>
                </div>
                <div className="insight-card">
                  <div className="insight-card-top"><span><i /> LEARNING PATH</span><b>01 / 03</b></div>
                  <strong>From software<br />to intelligent systems</strong>
                  <svg viewBox="0 0 180 58" aria-hidden="true">
                    <path className="chart-area" d="M2 49C23 47 27 35 46 39s27-20 46-14 29 13 43-2 23-8 43-20v55H2Z" />
                    <path className="chart-line" d="M2 49C23 47 27 35 46 39s27-20 46-14 29 13 43-2 23-8 43-20" />
                    <circle cx="92" cy="25" r="3" />
                    <circle cx="135" cy="23" r="3" />
                  </svg>
                </div>
                <div className="visual-footer"><span>ENGINEER</span><i /><span>LEARN</span><i /><span>APPLY</span></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="container">
            <div className="section-heading">
              <span className="section-index">01</span>
              <p>About</p>
            </div>
            <div className="about-grid">
              <div className="about-portrait">
                <div className="portrait-placeholder">
                  <span>KS</span>
                  <p>Professional portrait</p>
                </div>
                <div className="portrait-caption">
                  <span>Based in</span>
                  <strong>{profile.location}</strong>
                </div>
              </div>
              <div className="about-copy">
                <h2>From software foundations to intelligent systems.</h2>
                <p>
                  My journey started with computer science engineering and moved into 18 months of professional full-stack
                  development at Excelsior Technologies. Today, my M.Tech in Data Science expands that foundation into
                  machine learning, computer vision and practical AI integration.
                </p>
                <p>
                  I work where product logic, reliable engineering and useful data meet—turning complex requirements into
                  maintainable interfaces and backend systems, then measuring where intelligent features can genuinely help.
                </p>
                <div className="about-facts">
                  <div><strong>18</strong><span>months of professional experience</span></div>
                  <div><strong>5</strong><span>core project domains explored</span></div>
                  <div><strong>2</strong><span>consecutive roles at one company</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section-pad experience-section">
          <div className="container">
            <div className="section-heading">
              <span className="section-index">02</span>
              <p>Experience</p>
            </div>
            <div className="experience-head">
              <div>
                <span className="route-kicker">Excelsior Technologies · Ahmedabad</span>
                <h2>A career in motion.<br /><em>One path forward.</em></h2>
              </div>
              <p>Two connected chapters<br />December 2024 — May 2026</p>
            </div>
            <div className="timeline" aria-label="Career timeline">
              <div className="timeline-route" aria-hidden="true">
                <span className="route-line" />
                <span className="route-pin route-pin-start">START</span>
                <span className="route-pin route-pin-end">MAY '26</span>
              </div>
              {experience.map((item, index) => (
                <article className={`timeline-item timeline-item-${index + 1}`} key={item.role}>
                  <div className="timeline-stop">
                    <span className="timeline-marker" aria-hidden="true">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                    </span>
                    <div className="timeline-card">
                      <div className="timeline-card-top">
                        <span className="timeline-milestone">{item.milestone}</span>
                        <span className="timeline-date">{item.period}</span>
                      </div>
                      <h3>{item.role}</h3>
                      <p className="timeline-company">Excelsior Technologies <span>·</span> {item.location}</p>
                      <p className="timeline-summary">{item.summary}</p>
                      <ul>
                        {item.contributions.map((contribution) => (
                          <li key={contribution}><Check size={14} /> {contribution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section-pad projects-section">
          <div className="container">
            <div className="section-heading">
              <span className="section-index">03</span>
              <p>Selected work</p>
            </div>
            <div className="projects-head">
              <h2>Projects shaped by<br />real problem solving.</h2>
              <div className="project-filters" aria-label="Filter projects">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={projectFilter === filter ? 'active' : ''}
                    onClick={() => setProjectFilter(filter)}
                    aria-pressed={projectFilter === filter}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="project-list">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.4 }}
                    className={`project-card project-${project.visual}`}
                    key={project.id}
                  >
                    <button
                      className="project-main"
                      aria-label={`View ${project.title} case study`}
                      onClick={(event) => {
                        projectTriggerRef.current = event.currentTarget;
                        setSelectedProject(project);
                      }}
                    >
                      <ProjectVisual project={project} />
                      <div className="project-info">
                        <div className="project-number">{String(index + 1).padStart(2, '0')} / {project.eyebrow}</div>
                        <h3>{project.title}</h3>
                        <p>{project.tagline}</p>
                        <div className="tag-row">
                          {project.stack.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                        <span className="case-link">View case study <ArrowUpRight size={17} /></span>
                      </div>
                    </button>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad skills-section">
          <div className="container">
            <div className="section-heading">
              <span className="section-index">04</span>
              <p>Technical ecosystem</p>
            </div>
            <div className="skills-layout">
              <div className="skills-title">
                <h2>Tools organized around how I build.</h2>
                <p>From interface to infrastructure, the stack stays practical: readable code, tested integrations and useful data.</p>
              </div>
              <div className="skill-orbit">
                <div className="skill-core">Full<br />Stack</div>
                {skillGroups.map((group, index) => (
                  <article className={`skill-group skill-${index + 1}`} key={group.label}>
                    <h3>{group.label}</h3>
                    <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="section-pad education-section">
          <div className="container">
            <div className="section-heading">
              <span className="section-index">05</span>
              <p>Education</p>
            </div>
            <div className="education-grid">
              <h2>Academic foundation,<br />applied with curiosity.</h2>
              <div className="education-list">
                {education.map((item) => (
                  <article key={item.institution}>
                    <div className="education-year">{item.period}</div>
                    <div className="education-copy">
                      <h3>{item.degree}</h3>
                      <p>{item.institution}</p>
                      <small>{item.location}{item.detail ? ` · ${item.detail}` : ''}</small>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div id="certifications" className="certifications">
              <div className="cert-head">
                <h3>Certifications</h3>
                <p>Selected learning records</p>
              </div>
              <div className="cert-grid">
                {certifications.map((cert, index) => (
                  <article key={cert.name}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h4>{cert.name}</h4>
                    <p>{cert.issuer}</p>
                    {cert.credential_link ? (
                      <a className="credential-link" href={cert.credential_link} target="_blank" rel="noreferrer">
                        View credential <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="credential-unavailable">Credential link unavailable</span>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="achievements" className="achievements-section section-pad">
          <div className="container achievements-inner">
            <div className="achievements-heading">
              <span className="section-kicker">Recognition</span>
              <h2>Achievements</h2>
            </div>
            <div className="achievement-list">
              {achievements.map((achievement) => (
                <article className="achievement-card" key={achievement.title}>
                  <span className="achievement-indicator" aria-hidden="true" />
                  <div className="achievement-copy">
                    <span>{achievement.organization} · {achievement.milestone}</span>
                    <h3>{achievement.title}</h3>
                    <p>{achievement.description}</p>
                    {achievement.certificateUrl && (
                      <a href={achievement.certificateUrl} target="_blank" rel="noopener noreferrer">
                        View certificate <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">Get in touch</span>
              <h2>Have a project,<br />role or idea?</h2>
              <p>I am interested in software engineering roles and thoughtful collaborations.</p>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
              <div className="contact-social">
                {profile.linkedin ? (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile in a new tab" title="LinkedIn profile"><BrandIcon name="linkedin" /> LinkedIn</a>
                ) : (
                  <button onClick={() => showToast('LinkedIn profile URL pending.')} aria-label="LinkedIn profile URL pending" title="LinkedIn profile"><BrandIcon name="linkedin" /> LinkedIn</button>
                )}
                {profile.github ? (
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile in a new tab" title="GitHub profile"><BrandIcon name="github" /> GitHub</a>
                ) : (
                  <button onClick={() => showToast('GitHub profile URL pending.')} aria-label="GitHub profile URL pending" title="GitHub profile"><BrandIcon name="github" /> GitHub</button>
                )}
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              {contactState === 'success' ? (
                <div className="form-success">
                  <span><Check size={22} /></span>
                  <h3>Message ready.</h3>
                  <p>The contact form is UI-only during Phase 1. Backend submission will be connected in Phase 2.</p>
                  <button type="button" onClick={() => setContactState('idle')}>Send another message</button>
                </div>
              ) : (
                <>
                  <div className="form-row">
                    <label>Name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
                      <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
                  </div>
                    <label>Subject<input name="subject" type="text" placeholder="How can I help?" required /></label>
                    <label>Message<textarea name="message" rows="5" placeholder="Tell me about the role or project..." required /></label>
                  <button className="submit-button" type="submit" disabled={contactState === 'loading'}>
                    {contactState === 'loading' ? 'Sending...' : 'Send message'} <Send size={16} />
                  </button>
                  <small>Demo form · No message will be sent until Phase 2</small>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div>
            <button className="footer-name" onClick={() => scrollTo('home')}>{profile.fullName}</button>
            <p>{profile.role} · {profile.degree}</p>
          </div>
          <div className="footer-links">
            {sectionLinks.slice(0, 5).map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)}>{label}</button>
            ))}
          </div>
          <button className="back-top" onClick={() => scrollTo('home')} aria-label="Back to top">
            <ArrowUp size={18} />
          </button>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span>Designed & built with intention</span>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => event.target === event.currentTarget && setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} case study`}
          >
            <motion.div
              className="project-modal"
              ref={projectModalRef}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
            >
              <button ref={projectCloseRef} className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close case study">
                <X size={20} />
              </button>
              <ProjectVisual project={selectedProject} />
              <div className="modal-copy">
                <span>{selectedProject.eyebrow}</span>
                <h2>{selectedProject.title}</h2>
                <p className="modal-lede">{selectedProject.description}</p>
                <div className="modal-columns">
                  <div>
                    <h3>Key capabilities</h3>
                    <ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  </div>
                  <div>
                    <h3>Technology</h3>
                    <div className="tag-row">{selectedProject.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </div>
                <div className="modal-links">
                  {selectedProject.live && (
                    <a href={selectedProject.live} target="_blank" rel="noreferrer">
                      Live demo <ArrowUpRight size={16} />
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${selectedProject.title} on GitHub in a new tab`}
                      title={`${selectedProject.title} on GitHub`}
                    >
                      GitHub <BrandIcon name="github" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
      <CommandPalette
        open={commandPaletteOpen}
        currentSection={activeSection}
        onClose={closeCommandPalette}
        onNavigate={scrollTo}
        resumePdf={resumePdf}
      />
    </>
    </MotionConfig>
  );
}

export default App;
