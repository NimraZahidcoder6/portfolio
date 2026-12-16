import { useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, GraduationCap, Sparkles, ExternalLink, Download, MapPin
} from "lucide-react";

const projects = [
  {
    number: "01",
    type: "WEB DEVELOPMENT",
    title: "PulseFeed",
    description: "A modern social-style web application built with React and Supabase, exploring interactive interfaces and backend-connected features.",
    stack: ["React", "Supabase", "JavaScript", "CSS"],
    link: "https://github.com/"
  },
  {
    number: "02",
    type: "DATABASE SYSTEM",
    title: "Smart City Waste Management",
    description: "A database-driven system concept for managing waste bins, staff, routes, collection schedules, facilities, and citizen complaints.",
    stack: ["Python", "Flask", "Oracle SQL", "Database Design"],
    link: "https://github.com/"
  },
  {
    number: "03",
    type: "WEB PROTOTYPE",
    title: "UET Examination Website",
    description: "A university website prototype with navigation, notices archive, date-sheet tabs, download filters, and a clear user experience.",
    stack: ["HTML", "CSS", "JavaScript", "UI Design"],
    link: "https://github.com/"
  },
  {
    number: "04",
    type: "INNOVATION PROJECT",
    title: "Error Detection & Correction",
    description: "An interactive project exploring the concepts of detecting and correcting errors, developed as part of a hackathon-style build.",
    stack: ["React", "Web Development", "Problem Solving"],
    link: "https://github.com/"
  }
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS",
  "Python", "Java", "SQL", "Oracle SQL", "MongoDB",
  "Supabase", "Git & GitHub", "Figma", "VS Code"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="grain" />
      <header className="site-header">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>nimra<span>.</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Skills", "Projects", "Journey", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="eyebrow-line" /> SOFTWARE ENGINEERING STUDENT · UET TAXILA</div>
            <h1>Turning ideas<br />into <em>experiences.</em></h1>
            <p className="hero-intro">
              Hi, I'm <strong>Nimra Zahid</strong> — a Software Engineering student who enjoys
              creating thoughtful digital experiences, exploring new technologies, and solving
              real-world problems through code.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#about">A little about me <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-location"><MapPin size={15} /> Taxila, Pakistan <span>·</span> Open to learning opportunities</div>
          </div>

          <div className="hero-art reveal">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="portrait-card">
              <div className="portrait-top"><span>PORTFOLIO / 2026</span><Sparkles size={17} /></div>
              <div className="monogram">N<span>.</span>Z</div>
              <div className="portrait-bottom">
                <span>CURIOUS BY NATURE</span>
                <span>CREATIVE BY DESIGN</span>
              </div>
            </div>
            <div className="floating-note"><span className="note-dot" /> currently learning<br /><strong>building & growing</strong></div>
            <div className="hero-stamp">DESIGN<br />× CODE</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span /></a>
        </section>

        <section className="section about-section" id="about">
          <div className="container">
            <div className="section-kicker">01 — THE PERSON BEHIND THE CODE</div>
            <div className="section-heading-row">
              <h2>A little introduction<span>.</span></h2>
              <p className="section-aside">Good software lives at the intersection of useful functionality and a thoughtful user experience.</p>
            </div>
            <div className="about-layout">
              <div className="about-text">
                <p className="dropcap">I'm pursuing a Bachelor's degree in Software Engineering at the University of Engineering and Technology (UET), Taxila.</p>
                <p>My university journey has given me opportunities to explore web development, databases, software design, and problem-solving. I enjoy learning by building: turning concepts into working projects, understanding how systems fit together, and improving my work one step at a time.</p>
                <p>I'm especially interested in frontend development, UI/UX, and AI-powered applications. I'm always looking for opportunities to learn, collaborate, and create something meaningful.</p>
              </div>
              <div className="stats-grid">
                <div className="stat-card"><span>DEGREE</span><strong>BSSE</strong><small>Software Engineering</small></div>
                <div className="stat-card"><span>SEMESTER</span><strong>04</strong><small>Currently studying</small></div>
                <div className="stat-card"><span>CGPA</span><strong>3.35</strong><small>Current academic record</small></div>
                <div className="stat-card"><span>UNIVERSITY</span><strong>UET</strong><small>Taxila, Pakistan</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-kicker">02 — MY TOOLKIT</div>
            <div className="section-heading-row">
              <h2>Skills & technologies<span>.</span></h2>
              <p className="section-aside">Tools and technologies I've explored through coursework, labs, and hands-on projects.</p>
            </div>
            <div className="skills-layout">
              <div className="skills-intro"><Code2 size={28} /><h3>Learning.<br /><em>Building.</em><br />Improving.</h3><p>My toolkit keeps growing with every new challenge.</p></div>
              <div className="skill-cloud">{skills.map((skill, index) => <span className={`skill-pill pill-${index % 4}`} key={skill}>{skill}</span>)}</div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-kicker">03 — THINGS I'VE BUILT</div>
            <div className="section-heading-row">
              <h2>Selected projects<span>.</span></h2>
              <p className="section-aside">A selection of academic and hands-on work. Each project has been a chance to learn something new.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-meta"><span>{project.number} / {project.type}</span><a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ArrowUpRight size={19} /></a></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </article>
              ))}
            </div>
            <p className="project-footnote">Project links are placeholders for now — add your own GitHub repository URLs before publishing.</p>
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="container">
            <div className="section-kicker">04 — ALWAYS IN PROGRESS</div>
            <div className="section-heading-row">
              <h2>My learning journey<span>.</span></h2>
              <p className="section-aside">A snapshot of my education and ongoing learning.</p>
            </div>
            <div className="journey-list">
              <div className="journey-item"><div className="journey-icon"><GraduationCap size={21} /></div><div><span className="journey-label">CURRENT EDUCATION</span><h3>BS Software Engineering · UET Taxila</h3><p>Software Engineering Department · 4th semester · CGPA 3.35</p></div><span className="journey-date">PRESENT</span></div>
              <div className="journey-item"><div className="journey-icon"><Sparkles size={20} /></div><div><span className="journey-label">PROFESSIONAL LEARNING</span><h3>Google Data Analytics Certificate</h3><p>Exploring data analytics concepts through the Google certificate program on Coursera.</p></div><span className="journey-date">LEARNING</span></div>
              <div className="journey-item"><div className="journey-icon"><Code2 size={20} /></div><div><span className="journey-label">HANDS-ON EXPERIENCE</span><h3>Projects, labs & collaboration</h3><p>Building experience across frontend development, databases, software design, and collaborative development.</p></div><span className="journey-date">ONGOING</span></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <div className="contact-panel">
              <div className="section-kicker">05 — YOUR TURN</div>
              <div className="contact-content">
                <div><h2>Let's make<br /><em>something meaningful.</em></h2><p>I'm open to learning opportunities, collaborations, internships, and interesting projects.</p></div>
                <div className="contact-links">
                  <a href="mailto:YOUR_EMAIL@example.com"><Mail size={18} /> Email me <ArrowUpRight size={16} /></a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
                  <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
                </div>
              </div>
              <div className="contact-bottom"><span>NIMRA ZAHID · SOFTWARE ENGINEERING</span><span>THANKS FOR STOPPING BY ✳</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container"><a className="brand" href="#home">nimra<span>.</span></a><span>Designed & built with care · © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
    </>
  );
}

export default App;