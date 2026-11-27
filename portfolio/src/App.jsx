import { useState } from 'react';
import {
  profile, projects, experience, education, certifications, achievements
} from './data';
import Skills from './components/Skills.jsx';
import ContactForm from './components/ContactForm.jsx';

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['education', 'Education'], ['experience', 'Experience'], ['achievements', 'Achievements'],
  ['certifications', 'Certifications'], ['contact', 'Contact']
];

function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function App() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
          <span className="brand-mark">SR</span>
          <span className="brand-name">PERSONAL<br />PORTFOLIO</span>
        </a>

        <div className="sidebar-profile">
          <img src="/portrait.jpeg" alt="Vanthala Sankar Rao wearing a navy suit" />
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </div>
        </div>

        <span className="nav-label">MENU</span>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map(([id, label], index) => (
            <a key={id} href={`#${id}`} className={index === 0 ? 'nav-link active' : 'nav-link'}>
              <span className="nav-index">0{index + 1}</span>{label}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="availability"><span className="availability-dot" /> Open to opportunities</span>
          <button className="theme-toggle" onClick={toggleTheme} type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
            {theme === 'dark' ? 'Light appearance' : 'Dark appearance'}
          </button>
        </div>
      </aside>

      <main id="main" className="main-content">
        <header className="topbar">
          <span className="topbar-path">PORTFOLIO <span>/</span> {profile.name.toUpperCase()}</span>
          <a className="topbar-contact" href="#contact">Let’s connect <Arrow /></a>
        </header>

        <section id="home" className="hero">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-line" /> HELLO, I’M</div>
            <h1>Vanthala<br /><span>Sankar Rao.</span></h1>
            <p className="hero-role">Aspiring <span>Full Stack</span> Web Developer</p>
            <p className="hero-intro">I build responsive, interactive and user-friendly web applications using modern frontend and backend technologies.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <Arrow /></a>
              <a className="button button-secondary" href={`mailto:${profile.email}?subject=Resume%20request`}>Request my resume <Arrow /></a>
            </div>
            <div className="hero-socials" aria-label="Professional profiles">
              {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>}
            </div>
            <div className="hero-meta">
              <span><span className="meta-icon">⌖</span>{profile.location}</span>
              <span><span className="availability-dot" /> Available for internships & full-time roles</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-orbit orbit-one" />
              <div className="portrait-orbit orbit-two" />
              <img src="/portrait.jpeg" alt="Portrait of Vanthala Sankar Rao" />
              <div className="portrait-caption"><span>VIZAG, INDIA</span><span>17° 41′ N · 83° 13′ E</span></div>
            </div>
            <div className="float-card float-stack"><span className="float-icon">⌘</span><span><small>BUILDING WITH</small><strong>React · Node · MongoDB</strong></span></div>
            <div className="float-card float-code"><span className="code-mark">&lt;/&gt;</span><span><small>FOCUS</small><strong>Web development</strong></span></div>
            <span className="visual-spark spark-one">✳</span>
            <span className="visual-spark spark-two">✳</span>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-wheel" /> SCROLL TO EXPLORE</a>
          <span className="hero-number">01 <i /> 09</span>
        </section>

        <Section id="about" eyebrow="A LITTLE ABOUT ME" title="Building with curiosity." className="about-section">
          <div className="about-layout">
            <div className="about-copy">
              {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="language-row"><span className="mini-label">LANGUAGES</span>{profile.languages.map((language) => <span className="language-pill" key={language}>{language}</span>)}</div>
            </div>
            <div className="about-note">
              <span className="note-number">01</span>
              <div className="note-symbol">✳</div>
              <p>Thoughtful interfaces.<br /><span>Reliable foundations.</span></p>
              <span className="note-caption">LEARNING · BUILDING · GROWING</span>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="MY TOOLKIT" title="Skills & technologies">
          <p className="section-intro">The tools I use today and the areas I’m exploring next.</p>
          <Skills />
        </Section>

        <Section id="projects" eyebrow="SELECTED IDEAS" title="Projects in progress">
          <p className="section-intro">These are project placeholders from my portfolio brief. I’ll add verified descriptions, screenshots and links as each project is ready to share.</p>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className={`project-art art-${index + 1}`} aria-hidden="true">
                  <span className="art-index">0{index + 1}</span>
                  <span className="art-symbol">{['◉', '⌘', '✳', '◇'][index]}</span>
                  <span className="art-lines"><i /><i /><i /></span>
                  <span className="art-orbit" />
                </div>
                <div className="project-info">
                  <div className="project-label"><span>{project.category}</span><span className="placeholder-tag">CONCEPT</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="ACADEMIC BACKGROUND" title="Education">
          <div className="timeline">
            {education.map((item, index) => (
              <article className="timeline-item" key={item.title}>
                <span className="timeline-marker">0{index + 1}</span>
                <div className="timeline-content">
                  <div className="timeline-top"><h3>{item.title}</h3>{item.when && <span>{item.when}</span>}</div>
                  {item.org && <p>{item.org}</p>}
                  {item.extra && <span className="timeline-detail">{item.extra}</span>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="WORK EXPERIENCE" title="Experience">
          {experience.map((item) => (
            <article className="experience-card" key={`${item.title}-${item.org}`}>
              <div className="experience-header">
                <div><span className="experience-org">{item.org} <i>·</i> {item.place}</span><h3>{item.title}</h3></div>
                <span className="experience-date">{item.when}</span>
              </div>
              <span className="work-type">{item.type}</span>
              <ul className="experience-points">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <div className="experience-skills"><span>Customer communication</span><span>Accuracy</span><span>Teamwork</span><span>Responsibility</span></div>
            </article>
          ))}
        </Section>

        <Section id="achievements" eyebrow="MILESTONES" title="Achievements">
          <article className="highlight-card achievement-card">
            <div className="achievement-seal">✳</div>
            <div><span className="mini-label">HACKATHON PARTICIPATION · AAROHAN</span><h3>{achievements[0].title}</h3><p>{achievements[0].when}</p></div>
            <span className="highlight-arrow" aria-hidden="true">↗</span>
          </article>
        </Section>

        <Section id="certifications" eyebrow="RECOGNITION" title="Certifications">
          <div className="certificate-card">
            <div className="certificate-icon">✧</div>
            <div><span className="mini-label">CERTIFICATE · AUGUST 2019</span><h3>{certifications[0].title}</h3><p>{certifications[0].issuer}</p></div>
            <span className="certificate-date">AUG ’19</span>
          </div>
        </Section>

        <Section id="contact" eyebrow="GET IN TOUCH" title="Let’s build something." className="contact-section">
          <div className="contact-layout">
            <div className="contact-copy">
              <p>I’m actively looking for internship and full-time opportunities. If you have a role or project in mind, I’d be glad to hear from you.</p>
              <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a>
              <div className="contact-details">
                <div><span className="mini-label">PHONE</span><a href={`tel:+91${profile.phone}`}>+91 {profile.phone}</a></div>
                <div><span className="mini-label">LOCATION</span><span>{profile.location}</span></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </Section>

        <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>DESIGNED WITH PURPOSE <i>✳</i></span><a href="#home">BACK TO TOP ↑</a></footer>
      </main>
    </div>
  );
}
