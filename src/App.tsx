import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Dribbble,
  Instagram,
  Linkedin,
  Menu,
  X,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'Good Ritual',
    category: 'Brand identity · Packaging',
    year: '2026',
    description: 'A softer kind of self-care.',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Minimal skincare bottles in warm natural light',
    className: 'project-image--ritual',
    color: 'bg-[#e8c8b6]',
  },
  {
    number: '02',
    name: 'Forma House',
    category: 'Art direction · Digital',
    year: '2025',
    description: 'Room to live a little differently.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Warm, sculptural modern living room',
    className: 'project-image--forma',
    color: 'bg-[#cbd0c3]',
  },
  {
    number: '03',
    name: 'Sunday Somewhere',
    category: 'Naming · Brand identity',
    year: '2025',
    description: 'A little more outside, please.',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A sunlit mountain lake on a clear afternoon',
    className: 'project-image--sunday',
    color: 'bg-[#d7d4bb]',
  },
  {
    number: '04',
    name: 'Field Notes',
    category: 'Strategy · Packaging',
    year: '2023',
    description: 'Good things, grown with intention.',
    image:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Rows of green plants growing in a field',
    className: 'project-image--field',
    color: 'bg-[#c5d2bb]',
  },
]

const services = [
  ['01', 'Brand strategy', 'Positioning, naming, brand foundations'],
  ['02', 'Visual identity', 'Logos, art direction, design systems'],
  ['03', 'Digital experiences', 'Websites, e-commerce, digital products'],
  ['04', 'Packaging & print', 'Packaging, editorial, the lovely details'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Studio North home" onClick={closeMenu}>
          north<span>®</span>
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>
        </nav>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Independent design practice · Est. 2019</div>
          <h1>Good design<br />makes you <span>feel.</span></h1>
          <div className="hero-bottom">
            <p>
              We build thoughtful brands and digital experiences for people
              making the world a little more interesting.
            </p>
            <a className="round-link" href="#work" aria-label="Explore selected work">
              <ArrowDown size={19} strokeWidth={1.5} />
            </a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract sun and landscape illustration">
          <div className="hero-art-sun" />
          <div className="hero-art-orbit hero-art-orbit--one" />
          <div className="hero-art-orbit hero-art-orbit--two" />
          <div className="hero-art-landscape hero-art-landscape--back" />
          <div className="hero-art-landscape hero-art-landscape--front" />
          <span className="hero-art-note">A creative practice<br />for a changing world.</span>
                <span className="hero-art-index">SN—001 / 2026</span>
          <Asterisk className="hero-art-star" strokeWidth={1} />
        </div>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A few good things</span>
            <h2>Selected work<span className="heading-period">.</span></h2>
          </div>
          <span className="section-index">2024 — 2026&nbsp; / &nbsp;01—04</span>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <a className="project-card" href="#contact" key={project.number}>
              <div className={`project-image ${project.color} ${project.className}`}>
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span className="project-number">{project.number} / 04</span>
                <span className="project-open"><ArrowUpRight size={19} /></span>
                <span className="project-label">{project.name}</span>
              </div>
              <div className="project-meta">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span>{project.category}<br />{project.year}</span>
              </div>
            </a>
          ))}
        </div>
        <a className="text-link all-work-link" href="#contact">
          Have a project in mind? <ArrowUpRight size={16} />
        </a>
      </section>

      <section className="about-section" id="about">
        <div className="about-inner section-shell">
          <div className="about-photo">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=85"
              alt="Portrait of Riya Kapoor, founder of Studio North"
              loading="lazy"
            />
            <span className="photo-caption">RIYA KAPOOR — FOUNDER, THINKER, TEA MAKER</span>
            <span className="photo-mark">N<span>°</span></span>
          </div>
          <div className="about-copy">
            <span className="eyebrow">Small studio, big feelings</span>
            <h2>Nice to meet<br />you<span className="heading-period">.</span></h2>
            <p className="about-lede">
              I’m Riya, a designer and art director who believes the best work
              starts with a really good conversation.
            </p>
            <p className="about-detail">
              Studio North is an independent creative practice partnering with
              kind, ambitious people to make brands that mean something.
              Thoughtful by nature, curious by default, and always up for a
              challenge worth caring about.
            </p>
            <div className="about-footnote"><span>Based in Bengaluru, India</span><span>Working everywhere ↗</span></div>
          </div>
        </div>
      </section>

      <section className="services-section section-shell" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Ways we can work together</span>
            <h2>Good work, <em>together.</em></h2>
          </div>
          <p className="services-intro">
            Thoughtful from first hello to final hand-off. Bring a big idea,
            a tricky problem, or just a feeling something could be better.
          </p>
        </div>
        <div className="service-list">
          {services.map(([number, title, description]) => (
            <a href="#contact" className="service-row" key={number}>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowDownRight className="service-arrow" size={21} strokeWidth={1.5} />
            </a>
          ))}
        </div>
        <div className="availability"><span className="status-dot" /> Taking on select projects for Q1 2027</div>
      </section>

      <section className="quote-section">
        <div className="quote-inner section-shell">
          <span className="quote-mark">“</span>
          <blockquote>
            Riya has that rare ability to get to the heart of a thing —
            then make it look and feel like nothing we’ve seen before.
          </blockquote>
          <div className="quote-credit"><span className="quote-line" /> Meera Shah <span>Founder, Good Ritual</span></div>
          <span className="quote-index">A KIND WORD / 001</span>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-inner section-shell">
          <div className="footer-top">
            <div>
              <span className="eyebrow">Have a good one in mind?</span>
              <h2>Let’s make<br />something <em>matter.</em></h2>
            </div>
            <a className="footer-email" href="mailto:hello@studionorth.design">
              hello@studionorth.design <ArrowUpRight size={22} strokeWidth={1.5} />
            </a>
          </div>
          <div className="footer-bottom">
            <a className="wordmark footer-wordmark" href="#home">north<span>®</span></a>
            <span className="footer-location">Independent by design.<br />Bengaluru, India · Everywhere else.</span>
            <div className="social-links" aria-label="Social links">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="https://dribbble.com/" target="_blank" rel="noreferrer" aria-label="Dribbble"><Dribbble size={17} /></a>
            </div>
            <a className="back-to-top" href="#home">Back to top <ArrowRight size={14} /></a>
            <span className="copyright">© Studio North 2026</span>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
