import { useState, useEffect, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import healthyImg from "./image/healthy.png";
import globalImg from "./image/Global.png";
import nafasImg from "./image/nafas.png";
import cyberImg from "./image/cyber.png";
import visionImg from "./image/vision.png";
import storeImg from "./image/store.png";
import "./App.css";
import { FiLinkedin } from "react-icons/fi";
import { FaGithub } from "react-icons/fa6";
import { RiInstagramFill } from "react-icons/ri";

/* ============================================================
   CUSTOM CURSOR
============================================================ */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      }
    };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px,${ring.current.y}px)`;
      }
      raf.current = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      dotRef.current?.classList.add("cursor-hover");
      ringRef.current?.classList.add("cursor-hover");
    };
    const onLeave = () => {
      dotRef.current?.classList.remove("cursor-hover");
      ringRef.current?.classList.remove("cursor-hover");
    };

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button,.project-card,.stat-card").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    raf.current = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef}></div>
      <div className="cursor-ring" ref={ringRef}></div>
    </>
  );
}

/* ============================================================
   LOADING SCREEN
============================================================ */
function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLeaving(true);
            setTimeout(onDone, 700);
          }, 300);
          return 100;
        }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`loading-screen ${leaving ? "loading-leave" : ""}`}>
      <div className="loading-orb loading-orb-1"></div>
      <div className="loading-orb loading-orb-2"></div>

      <div className="loading-content">
        <div className="loading-logo">SuNcYbeR</div>
        <div className="loading-tagline">Frontend Developer & Cybersecurity Student</div>

        <div className="loading-bar-wrap">
          <div className="loading-bar" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="loading-percent">{progress}%</div>
      </div>
    </div>
  );
}

/* ============================================================
   NAVBAR
============================================================ */
function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["home", "skills", "projects", "certifications", "contact"];

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="logo">SuNcYbeR</div>

      {/* Desktop links */}
      <ul className="nav-links desktop-links">
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l}`} onClick={() => setMenuOpen(false)}>
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          </li>
        ))}

        <li className="icons">
          <a href="https://www.linkedin.com/in/shams-wael-013b89353" target="_blank" rel="noreferrer">
            <FiLinkedin size={20} />
          </a>
        </li>
        <li className="icons">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <RiInstagramFill size={20} />
          </a>
        </li>
        <li className="icons">
          <a href="https://github.com/shams-w" target="_blank" rel="noreferrer">
            <FaGithub size={20} />
          </a>
        </li>

        {/* Dark / Light toggle */}
        <li>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="Toggle theme">
            {darkMode ? "☀️" : "🌙"}
          </button>
        </li>
      </ul>

      {/* Mobile right side */}
      <div className="mobile-right">
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        {links.map((l) => (
          <a key={l} href={`#${l}`} onClick={() => setMenuOpen(false)}>
            {l.charAt(0).toUpperCase() + l.slice(1)}
          </a>
        ))}
        <div className="mobile-socials">
          <a href="https://www.linkedin.com/in/shams-wael-013b89353" target="_blank" rel="noreferrer"><FiLinkedin size={22} /></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><RiInstagramFill size={22} /></a>
          <a href="https://github.com/shams-w" target="_blank" rel="noreferrer"><FaGithub size={22} /></a>
        </div>
      </div>
    </nav>
  );
}

/* ============================================================
   INTERSECTION OBSERVER HOOK
============================================================ */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/* ============================================================
   ANIMATED SECTION
============================================================ */
function Section({ children, className = "", delay = 0, id }) {
  const [ref, inView] = useInView();
  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-section ${inView ? "revealed" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
    </section>
  );
}

/* ============================================================
   SKILL CIRCLE — animated stroke on reveal
============================================================ */
function SkillCircle({ name, level }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div className="skill-circle-card" ref={ref}>
      <div className="circle-wrap">
        <svg viewBox="0 0 36 36" className="circle">
          <defs>
            <linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6c63ff" />
                <stop offset="100%" stopColor="#00c3ff" />
            </linearGradient>
          </defs>
          <path
            className="circle-bg"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="circle-progress"
            strokeDasharray={inView ? `${level}, 100` : "0, 100"}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            style={{ transition: "stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1) 0.2s" }}
          />
        </svg>
        <div className="circle-number">{inView ? `${level}%` : "0%"}</div>
      </div>
      <div className="skill-name">{name}</div>
    </div>
  );
}

/* ============================================================
   APP
============================================================ */
export default function App() {
  const [typed, setTyped] = useState("");
  const [heroVisible, setHeroVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const fullText = "Hi, I'm Shams.";

  // Apply dark/light class to body
  useEffect(() => {
    document.body.classList.toggle("light-mode", !darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, [loaded]);

  useEffect(() => {
    if (!heroVisible) return;
    let i = 0;
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, [heroVisible]);

  const skills = [
    { name: "HTML",         level: 100 },
    { name: "CSS",          level: 100 },
    { name: "JavaScript",   level: 95  },
    { name: "React",        level: 99  },
    { name: "Vite",         level: 90  },
    { name: "Python",       level: 97  },
    { name: "Cybersecurity",level: 80  },
    { name: "UI/UX",        level: 87  },
    { name: "Bootstrap",    level: 99  },
    { name: "OOP",          level: 99  },
    { name: "Tailwind CSS", level: 100 },
    { name: "Git & GitHub", level: 90  },
  ];

  const projects = [
    { title: "HealthyLife",     desc: "A website for diet plans, nutrition tips, and appointment booking.",                image: healthyImg, liveUrl: "https://shams-w.github.io/Healthylife/",     githubUrl: "https://shams-w.github.io/Healthylife/" },
    { title: "GlobalAdventures",desc: "A platform for travel packages, tours, and activity booking.",                     image: globalImg,  liveUrl: "https://shams-w.github.io/GlobalAdventures/", githubUrl: "https://shams-w.github.io/GlobalAdventures/" },
    { title: "CyberShield",     desc: "A cybersecurity learning platform with quizzes, registration, and resources.",     image: cyberImg,   liveUrl: "https://shams-w.github.io/Cybershield/",      githubUrl: "https://shams-w.github.io/Cybershield/" },
    { title: "Vision",          desc: "An online store for Egyptian streetwear and t-shirts.",                            image: visionImg,  liveUrl: "https://shams-w.github.io/-Vision-/",         githubUrl: "https://shams-w.github.io/-Vision-/" },
    { title: "Perfume Website", desc: "A small e-commerce site for selling perfumes.",                                    image: nafasImg,   liveUrl: "https://shams-w.github.io/NAFAAS/",           githubUrl: "https://shams-w.github.io/NAFAAS/" },
    { title: "Store Devices",   desc: "A Java-based store for browsing and buying electronics.",                          image: storeImg,   liveUrl: "https://shams-w.github.io/store/",            githubUrl: "https://shams-w.github.io/store/" },
  ];

  const certifications = [
    { title: "Front-End Web Development",   issuer: "SEF Academy",          year: "2025", icon: "🖥️", color: "#6c63ff" },
    { title: "JavaScript Algorithms",       issuer: "freeCodeCamp",         year: "2025", icon: "⚡", color: "#f7df1e" },
    { title: "Cybersecurity Fundamentals",  issuer: "Edraak",        year: "2024", icon: "🔐", color: "#00c3ff" },
    { title: "Python Essentials",           issuer: "Youtube",        year: "2024", icon: "🐍", color: "#4ade80" },
    { title: "Networking Basics",           issuer: "University",        year: "2024", icon: "🌐", color: "#f97316" },
    { title: "Git & GitHub",                issuer: "We Develop",           year: "2025", icon: "🗂️", color: "#e879f9" },
  ];

  if (!loaded) return <LoadingScreen onDone={() => setLoaded(true)} />;

  return (
    <div className={`app-root ${darkMode ? "dark" : "light"}`}>
      <CustomCursor />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* ===== HERO ===== */}
      <section id="home" className={`hero-section ${heroVisible ? "hero-visible" : ""}`}>
        <div className="hero-bg-grid"></div>
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-particles">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="particle" style={{ "--i": i }}></span>
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Available for work
            </div>

            <h1 className="hero-title">
              {typed}<span className="cursor">|</span>
            </h1>

            <h2 className="hero-job">
              Frontend Developer &<br />
              <span className="gradient-text">Cybersecurity Student</span>
            </h2>

            <p className="hero-sub">
              I build modern responsive websites with React, Vite and clean UI/UX design.
            </p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="#contact" className="btn-ghost">Contact Me</a>

              {/* CV Download */}
              <a href="https://drive.google.com/drive/folders/1Bcmp8xWaBmMBNAexmdPpnPcWPHAJ93er" download className="btn-cv">
                <span className="cv-icon">⬇</span> Download CV
              </a>
              
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-image-glow"></div>
            <div className="hero-image-ring ring-1"></div>
            <div className="hero-image-ring ring-2"></div>
            <div className="hero-image-ring ring-3"></div>
            <div className="hero-image">
              <img src={heroImg} alt="profile" />
            </div>
          </div>
        </div>

        <div className="hero-stats">
          {[
            { num: "10+",  label: "Projects" },
            { num: "3rd",  label: "Year Cybersecurity" },
            { num: "1+",   label: "Years Web Dev" },
            { num: "100%", label: "Passion" },
          ].map((s) => (
            <div className="stat-card" key={s.label}>
              <h3>{s.num}</h3>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <Section className="about-section">
        <div className="section-label">About Me</div>
        <h2 className="section-title">Who am I?</h2>
        <p className="section-body">
          I'm a Cyber Security student entering my third year this September. I've been studying Web Development since last July and completed Front-End technologies including HTML, CSS, JavaScript, Tailwind CSS, Bootstrap, OOP, and React. I also completed Git & GitHub, built several projects, and finished networking studies. Currently, I'm starting my Back-End journey to become a Full-Stack Developer.
        </p>
      </Section>

      {/* ===== SKILLS ===== */}
      <Section id="skills" className="skills-section">
        <div className="section-label">My Skills</div>
        <h2 className="section-title">Technologies I Use</h2>

        <div className="skills-wrapper">
          <button className="arrow left" onClick={() => document.getElementById("skills-scroll").scrollBy({ left: -220, behavior: "smooth" })}>‹</button>

          <div className="skills-scroll" id="skills-scroll">
            {skills.map((skill) => (
              <SkillCircle key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </div>

          <button className="arrow right" onClick={() => document.getElementById("skills-scroll").scrollBy({ left: 220, behavior: "smooth" })}>›</button>
        </div>
      </Section>

      {/* ===== PROJECTS ===== */}
      <Section id="projects" className="projects-section">
        <div className="section-label">Portfolio</div>
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="project-card" key={i}>
              <div className="project-image">
                <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                 <div className="project-dark-overlay"></div>
                {/* Hover overlay */}
                <div className="project-overlay">
                  <h3 className="overlay-title">{project.title}</h3>
                  <div className="overlay-buttons">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="overlay-btn">Live Demo</a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="overlay-btn overlay-btn-ghost">GitHub</a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-buttons">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><button className="btn-live">Live Demo</button></a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><button className="btn-gh">GitHub</button></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

{/* ===== CERTIFICATIONS ===== */}
      <Section id="certifications" className="certs-section">
        <div className="section-label">Credentials</div>
        <h2 className="section-title">Certifications</h2>

        {/* الكارد الموجودة زي ما هي */}
        <div className="certs-grid">
          {certifications.map((cert, i) => (
            <div className="cert-card" key={i} style={{ "--cert-color": cert.color }}>
              <div className="cert-icon">{cert.icon}</div>
              <div className="cert-info">
                <h3>{cert.title}</h3>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>
              <div className="cert-year">{cert.year}</div>
              <div className="cert-glow"></div>
            </div>
          ))}
        </div>

        {/* ✅ الزرارين تحت الكارد */}
        <div className="certs-drive-buttons">
          <a
            href="https://drive.google.com/drive/folders/1BCtisMSpC1Jdsi-95drtjGs79t2SlPJ-"
            target="_blank"
            rel="noopener noreferrer"
            className="certs-drive-btn"
          >
            Academic Certificates
          </a>
          <a
            href="https://drive.google.com/drive/folders/1HJu6x2IjfuyO05D0CmKpbO5PP6yDHzLP"
            target="_blank"
            rel="noopener noreferrer"
            className="certs-drive-btn certs-drive-btn-2"
          >
            Volunteer Certificates
          </a>
        </div>
      </Section>

      {/* ===== EXPERIENCE ===== */}
      <Section className="experience-section">
        <div className="section-label">Experience</div>
        <h2 className="section-title">My Journey</h2>

        <div className="timeline">
          {[
            { year: "2023", title: "Volunteering Journey Begins",           desc: "Volunteered at several major events: Egyptian Super Cup, Ataya Exhibition, Abu Dhabi International Book Fair, Sheikh Sultan Bin Zayed Polo Cup, YOMAX / ADNEC Exhibition, and Al Nayya Mobile Phones Exhibition." },
            { year: "2024", title: "Zayed Award, Super Cups & Professional Growth", desc: "Volunteered at the Zayed Award for Human Fraternity, Saudi Super Cup, and Egyptian Super Cup. Also volunteered at Al Nayya Mobile Exhibition and the Multiple Sclerosis Council." },
            { year: "2025", title: "Started Frontend Development",          desc: "Learned HTML, CSS, JavaScript and responsive web design. Worked at We Develop, completed a course with SEF, and took multiple web development and cybersecurity courses." },
            { year: "2025", title: "React & Vite Projects",                 desc: "Built multiple modern UI projects and portfolio websites." },
            { year: "Now",  title: "Cybersecurity Student",                 desc: "Third-year Cybersecurity student, sharpening programming and security skills through hands-on projects and specialized web and cybersecurity courses." },
          ].map((item, i) => (
            <div className="timeline-item" key={i}>
              <span className="timeline-year">{item.year}</span>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

{/* ===== CONTACT ===== */}
<Section id="contact" className="contact-section">
  <div className="section-label">Contact</div>
  <h2 className="section-title">Let's Work Together</h2>

  <div className="contact-inner">
    {/* الجانب الأيسر — معلومات */}
    <div className="contact-image-side">
      <div className="contact-info-title">Get in touch</div>

      <div className="contact-info-items">
        <div className="contact-info-item">
          <span className="contact-info-icon">📍</span>
          <div>
            <p className="contact-info-label">Location</p>
            <p className="contact-info-value">Abu Dhabi, UAE</p>
          </div>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-icon">💼</span>
          <div>
            <p className="contact-info-label">Status</p>
            <p className="contact-info-value">Available for work</p>
          </div>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-icon">✉️</span>
          <div>
            <p className="contact-info-label">Email</p>
            <p className="contact-info-value">shamswael152@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="contact-side-glow"></div>
    </div>

    {/* الفورم */}
    <form className="contact-form" action="https://formspree.io/f/meedpkea" method="POST">
      <div className="form-row">
        <input type="text"  name="first_name" placeholder="First Name"    required />
        <input type="text"  name="last_name"  placeholder="Last Name"     required />
      </div>
      <div className="form-row">
        <input type="email" name="email"      placeholder="Email Address" required />
        <input type="tel"   name="phone"      placeholder="Phone Number" />
      </div>
      <input    type="text"  name="subject"  placeholder="Subject"        required />
      <textarea name="message" rows="6"      placeholder="Write your message..." required></textarea>
      <button type="submit" className="submit-btn">Send Message </button>
    </form>
  </div>
</Section>

      {/* ===== FOOTER ===== */}
      <footer className="footer-section">
        <div className="footer-orb"></div>
        <h2 className="footer-title">Thanks for visiting</h2>
        <p className="footer-copy">
          Built with
          <img src={reactLogo} alt="React" width="18" className="inline-logo" />
          React &
          <img src={viteLogo} alt="Vite" width="18" className="inline-logo" />
          Vite
        </p>
        <div className="footer-socials">
          <a href="https://github.com/shams-w">GitHub</a>
          <a href="https://www.linkedin.com/in/shams-wael-013b89353">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}