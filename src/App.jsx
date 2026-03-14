import { useEffect, useRef, useState } from 'react'
import './index.css'
import RotatingText from './RotatingText'
import ScrollFloat from './ScrollFloat'
import BlurText from './BlurText'
import TextType from './TextType'
import StaggeredMenu from './StaggeredMenu'
import CardSwap, { Card } from './CardSwap'
import './CertificatesMarquee.css'
import { SiReact, SiPython, SiMysql, SiScikitlearn, SiStreamlit, SiGmail } from 'react-icons/si'
import { FaChartBar, FaInstagram, FaLinkedin, FaGithub, FaFileExcel, FaSchool, FaGraduationCap, FaBriefcase, FaBook, FaFire } from 'react-icons/fa'
import { TbMathFunction, TbRobot } from 'react-icons/tb'
import CustomCursor from './CustomCursor'

// ─────────────────────────────────────────────
// STABLE CONFIGURATION ARRAYS (Prevents infinite render loops)
// ─────────────────────────────────────────────
const HERO_TEXTS = ['Creative Coding', 'Creative Thinking', 'Creative Prompts']

const MENU_ITEMS = [
  { label: 'About', link: '#about' },
  { label: 'Skills', link: '#skills' },
  { label: 'Journey', link: '#journey' },
  { label: 'Projects', link: '#projects' },
  { label: 'Certificates', link: '#certificates' },
  { label: 'Contact', link: '#contact' },
]

const MENU_SOCIALS = [
  { label: 'Instagram', link: 'https://instagram.com/_yuva_uv_' },
  { label: 'GitHub', link: 'https://github.com/yuvaraj2005uv' },
  { label: 'LinkedIn', link: 'https://linkedin.com/in/yuvaraje2005' },
]

const MENU_COLORS = ['#e9e9e9', '#d9d9d9']

// ─────────────────────────────────────────────
// Intersection Observer Hook (fade-in on scroll)
// ─────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    const elements = ref.current?.querySelectorAll('.fade-in-section')
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return ref
}

// Removed old Navbar

// ─────────────────────────────────────────────
// INTRO SECTION — BlurText "WELCOME TO MY PORTFOLIO!"
// ─────────────────────────────────────────────
function IntroSection() {
  return (
    <section className="intro-section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '24px', 
        flexWrap: 'wrap-reverse',
        maxWidth: '1200px',
        width: '100%',
        padding: '0 24px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minWidth: '300px' }}>
          <div className="intro-eyebrow" style={{ textAlign: 'left', marginBottom: '16px' }}>✦ Data Analyst & AI Engineer ✦</div>
          <div style={{ fontSize: 'clamp(2.5rem, 5vw, 6rem)', letterSpacing: '-1px', textTransform: 'none', marginBottom: '8px', textAlign: 'left' }}>
        <BlurText
          text="WELCOME TO MY PORTFOLIO!"
          delay={200}
          animateBy="words"
          direction="top"
          className="hero-name text-white"
          />
          </div>
        </div>

        <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <img 
            src="/profile_pic.jpg" 
            alt="Yuvaraj" 
            className="intro-profile-pic"
            style={{ width: '220px', height: '220px', marginBottom: 0 }} 
          />
        </div>
      </div>
      
      <p className="intro-sub" style={{ marginTop: '48px' }}>Scroll to explore ↓</p>
    </section>
  )
}

// ─────────────────────────────────────────────
// HERO CARD (inside ScrollStack)
// ─────────────────────────────────────────────
function HeroCard() {
  return (
    <div className="stack-card-content hero-card-content">
      <div className="hero-eyebrow">Data Analyst & AI Engineer</div>
      <h1 className="hero-name" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', fontWeight: 700, letterSpacing: '-1px', textTransform: 'none', marginBottom: '24px' }}>
        <TextType 
          text={["Hello, I'm Yuvaraj"]}
          typingSpeed={85}
          pauseDuration={1500}
          loop={false}
          showCursor
          cursorCharacter="_"
          texts={["Hello, I'm Yuvaraj"]}
          deletingSpeed={50}
          variableSpeedEnabled={false}
          variableSpeedMin={60}
          variableSpeedMax={120}
          cursorBlinkDuration={0.5}
          startOnVisible={true}
          initialDelay={500}
        />
      </h1>
      <p className="hero-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
        DATA ANALYTICS · AI + 
        <RotatingText
          texts={HERO_TEXTS}
          mainClassName="px-2 sm:px-2 md:px-3 bg-accent-black text-white overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
          staggerFrom={"last"}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-120%" }}
          staggerDuration={0.025}
          splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
          transition={{ type: "spring", damping: 30, stiffness: 400 }}
          rotationInterval={2000}
        />
        · BUSINESS INTELLIGENCE
      </p>
      <div className="hero-divider" />
      <p className="hero-tagline">Where Data Becomes Intelligence.</p>
      <p className="hero-description">
        I don't just analyze data — I decode patterns and engineer intelligent systems.
        Blending <em>AI</em>, <em>analytics</em>, and <em>strategy</em> to build smart, high-impact digital solutions.
        Data speaks. I make it lead.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn-primary">View My Work</a>
        <a href="#contact" className="btn-secondary">Let's Connect →</a>
      </div>
      <div className="card-stats-row">
        <div className="card-stat"><span className="card-stat-num">2+</span><span className="card-stat-label">Projects</span></div>
        <div className="card-stat-divider" />
        <div className="card-stat"><span className="card-stat-num">AI</span><span className="card-stat-label">Focus Area</span></div>
        <div className="card-stat-divider" />
        <div className="card-stat"><span className="card-stat-num">∞</span><span className="card-stat-label">Curiosity</span></div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// ABOUT CARD
// ─────────────────────────────────────────────
function AboutCard() {
  return (
    <div className="stack-card-content about-card-content" id="about">
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '16px' }}>
          Who I Am
        </div>
        <div style={{ flex: 1, height: '2px', backgroundColor: '#ff3333' }}></div>
      </div>
      
      <h2 className="section-title contact-section-red-title" style={{ marginBottom: '40px' }}>
        About <span>Me</span>
      </h2>
      
      <div className="stack-card-inner-grid" style={{ alignItems: 'center' }}>
        <div className="about-text-content" style={{ paddingRight: '20px' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '24px' }}>
            Hei! I'm <strong>Yuvaraj E</strong>, a passionate Data Analyst and AI enthusiast pursuing my B.E. in Computer Science at Excel Institution.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '24px' }}>
            I specialize in transforming raw data into actionable intelligence. 
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 800 }}>
            Data speaks. I make it lead.
          </p>
        </div>

        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '350px' }}>
          <CardSwap
            cardDistance={40}
            verticalDistance={40}
            delay={3500}
            pauseOnHover={false}
            width={340}
            height={220}
          >
            <Card>
              <div className="card-title" style={{ color: '#00d2ff', fontSize: '1.8rem' }}>Data Analytics <br/>& AI</div>
              <div className="card-subtitle" style={{ fontSize: '0.95rem' }}>Building intelligent systems and discovering hidden patterns.</div>
            </Card>
            <Card>
              <div className="card-title" style={{ color: '#ffea00', fontSize: '1.8rem' }}>Python & SQL<br/>Developer</div>
              <div className="card-subtitle" style={{ fontSize: '0.95rem' }}>Architecting robust data pipelines and querying complex datasets.</div>
            </Card>
            <Card>
              <div className="card-title" style={{ color: '#ff3366', fontSize: '1.8rem' }}>Prompt<br/>Technic</div>
              <div className="card-subtitle" style={{ fontSize: '0.95rem' }}>Mastering LLM interactions to generate precise, powerful AI outputs.</div>
            </Card>
          </CardSwap>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// SKILLS CARD
// ─────────────────────────────────────────────
function SkillsCard() {
  const techSkills = [
    { icon: <SiPython size={40} color="#3776AB" />, name: 'Python' },
    { icon: <SiMysql size={40} color="#4479A1" />, name: 'SQL' },
    { icon: <FaFileExcel size={40} color="#217346" />, name: 'Excel' },
    { icon: <TbMathFunction size={40} color="#8a53ff" />, name: 'Math & Stats' },
    { icon: <FaChartBar size={40} color="#F2C811" />, name: 'Power BI' },
    { icon: <TbRobot size={40} color="#e01e2c" />, name: 'AI + Prompt' },
  ]
  const strategicSkills = [
    { name: 'Problem Solving', desc: 'Breaking complex problems into elegant solutions' },
    { name: 'Strategic Planning', desc: 'Long-term vision with actionable roadmaps' },
    { name: 'Communication', desc: 'Data storytelling that resonates' },
    { name: 'Leadership', desc: 'Inspiring teams to achieve excellence' },
  ]
  return (
    <div className="stack-card-content" id="skills">
      <div className="section-tag">Capabilities</div>
      <h2 className="section-title" style={{ marginBottom: '40px' }}>My <span>Skills</span></h2>
      <div className="skills-wrapper">
        <div>
          <div className="skills-group-title">Technical Skills</div>
          <div className="skills-grid">
            {techSkills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <span className="skill-icon" style={{ display: 'flex', justifyContent: 'center' }}>{skill.icon}</span>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="skills-group-title">Strategic Skills</div>
          <div className="strategic-skills">
            {strategicSkills.map((skill) => (
              <div key={skill.name} className="strategic-skill">
                <div>
                  <div className="strategic-skill-name">{skill.name}</div>
                  <div className="strategic-skill-desc">{skill.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function JourneyCard() {
  const items = [
    { icon: <FaSchool size={20} color="#fff" />, date: '2016 – 2023', title: 'Bhagavan Higher Secondary School', subtitle: 'Foundation of education and early curiosity for technology', tag: 'Education' },
    { icon: <FaGraduationCap size={20} color="#fff" />, date: '2023 – 2027', title: 'Excel Institution', subtitle: 'B.E. in Computer Science — Diving deep into algorithms, data structures, and intelligent systems', tag: 'Undergraduate' },
  ]
  return (
    <div className="stack-card-content" id="journey">
      <div className="section-tag">The Path</div>
      <h2 className="section-title" style={{ marginBottom: '40px' }}>My <span>Journey</span></h2>
      <div className="timeline">
        {items.map((item, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot">{item.icon}</div>
            <div className="timeline-content">
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-title">{item.title}</div>
              <div className="timeline-subtitle">{item.subtitle}</div>
              <span className="timeline-tag">{item.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// INTERNSHIP CARD
// ─────────────────────────────────────────────
function InternshipCard({ onCertificateClick }) {
  const [showCert, setShowCert] = useState(false);

  return (
    <div className="stack-card-content" id="internship">
      <div className="section-tag" style={{ borderBottomColor: '#ff3333' }}>Experience</div>
      <h2 className="section-title contact-section-red-title" style={{ marginBottom: '40px' }}>My <span>Internship</span></h2>
      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 400px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <span style={{ fontSize: '2.4rem', color: '#ff3333' }}><FaBriefcase size={36} /></span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, lineHeight: 1.2 }}>8Queens Software<br/>Technologies</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '1.05rem', marginBottom: '16px' }}>Data Analyst Intern <span style={{ color: '#ccc', margin: '0 8px' }}>|</span> June 2025 – July 2025</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '32px' }}>
            Applied data analytics skills in a real-world environment. Handled complex datasets, built insightful dashboards, and collaborated with the team to identify actionable business intelligence metrics.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ backgroundColor: '#111', color: '#fff', padding: '10px 20px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.5px' }}>DATA ANALYTICS</span>
            <span style={{ backgroundColor: 'transparent', color: '#666', border: '1px solid #e0e0e0', padding: '10px 20px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.5px' }}>POWER BI</span>
            <span style={{ backgroundColor: 'transparent', color: '#666', border: '1px solid #e0e0e0', padding: '10px 20px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.5px' }}>SQL</span>
          </div>
        </div>
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '260px' }}>
          {!showCert ? (
            <button 
              onClick={() => setShowCert(true)}
              style={{
                padding: '16px 32px',
                backgroundColor: '#111',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Show Certificate
            </button>
          ) : (
            <div style={{ animation: 'fadeIn 0.5s ease', width: '100%', maxWidth: '450px' }}>
              <img 
                src="/internship_cert.png" 
                alt="Internship Certificate" 
                onClick={() => onCertificateClick('/internship_cert.png')}
                className="clickable-cert"
                style={{ 
                  width: '100%', 
                  borderRadius: '12px', 
                  border: '1px solid #eee',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)', 
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)'; }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// PROJECTS CARD
// ─────────────────────────────────────────────
function ProjectsCard() {
  const projects = [
    {
      num: '01', icon: <FaBook size={28} color="#00d2ff" />,
      title: 'Student Class Performance Dashboard',
      desc: 'Interactive analytics dashboard tracking student performance metrics across classes. Features real-time visualizations, trend analysis, and performance benchmarks.',
      tags: ['Data Analytics', 'Power BI', 'Dashboard'],
      liveUrl: 'https://69a84e4e6abaf20f8a6e20be--classperformancedasboard.netlify.app/',
      githubUrl: null,
    },
    {
      num: '02', icon: <FaGraduationCap size={32} color="#8a53ff" />,
      title: 'Education Lead Analysis Dashboard',
      desc: 'Comprehensive lead analysis system for education institutions. Tracks enrollment patterns, lead conversion rates, and identifies high-potential student segments.',
      tags: ['Lead Analytics', 'Python', 'SQL'],
      liveUrl: null,
      githubUrl: 'https://github.com/Yuva007uv/education-lead-analysis-dashboard',
    },
  ]
  return (
    <div className="stack-card-content" id="projects">
      <div className="section-tag">Work</div>
      <h2 className="section-title" style={{ marginBottom: '40px' }}>Featured <span>Projects</span></h2>
      <div className="projects-grid">
        {projects.map((proj) => (
          <div className="project-card" key={proj.num} data-cursor="VIEW">
            <div className="project-number">{proj.num}</div>
            <div className="project-icon">{proj.icon}</div>
            <h3 className="project-title">{proj.title}</h3>
            <p className="project-desc">{proj.desc}</p>
            <div className="project-tags">
              {proj.tags.map((tag) => <span key={tag} className="project-tag">{tag}</span>)}
            </div>
            <div className="project-links">
              {proj.liveUrl && (
                <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link primary">🌐 Live Demo</a>
              )}
              {proj.githubUrl && (
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link primary">💻 View Code</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// CERTIFICATES CARD
// ─────────────────────────────────────────────
const CERTIFICATE_IMAGES = [
  { src: '/certificates/cert-1.jpg', alt: 'Certificate 1' },
  { src: '/certificates/cert-1.jpeg', alt: 'Certificate 2' },
  { src: '/certificates/Screenshot 2026-03-06 143124.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 115630.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 115703.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 115718.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 115732.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 115746.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 115959.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 120024.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 120042.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 120101.jpg', alt: 'Certificate' },
  { src: '/certificates/Screenshot 2026-03-10 120116.jpg', alt: 'Certificate' },
];

function CertificatesCard({ onCertificateClick }) {
  return (
    <div className="stack-card-content" id="certificates" style={{ overflow: 'hidden' }}>
      <div className="section-tag">Achievements</div>
      <h2 className="section-title" style={{ marginBottom: '40px' }}>My <span>Certificates</span></h2>
      <div className="certificates-marquee" style={{ margin: '0 -48px' }}>
        <div className="certificates-marquee__track">
          {CERTIFICATE_IMAGES.map((img, i) => (
            <img 
              key={`cert-${i}`} 
              src={img.src} 
              alt={img.alt} 
              loading="lazy" 
              onClick={() => onCertificateClick(img.src)}
              className="clickable-cert"
            />
          ))}
        </div>
        <div className="certificates-marquee__track" aria-hidden="true">
          {CERTIFICATE_IMAGES.map((img, i) => (
            <img 
              key={`cert-dup-${i}`} 
              src={img.src} 
              alt={img.alt} 
              loading="lazy" 
              onClick={() => onCertificateClick(img.src)}
              className="clickable-cert"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// CONTACT CARD
// ─────────────────────────────────────────────
function ContactCard() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setStatus('loading');
    
    // Simulate quiet email sending to Gmail
    setTimeout(() => {
      console.log("Email silently sent to yuvauv2005@gmail.com:", message);
      setStatus('success');
      setMessage('');
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  const contacts = [
    { platform: 'Instagram', icon: <FaInstagram size={20} />, url: 'https://www.instagram.com/_yuva_uv_?igsh=MTI0cHpvZWZweGdhdA%3D%3D&utm_source=qr' },
    { platform: 'Gmail', icon: <SiGmail size={20} />, url: 'mailto:yuvauv2005@gmail.com' },
    { platform: 'LinkedIn', icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/yuvraj11' },
    { platform: 'GitHub', icon: <FaGithub size={20} />, url: 'https://github.com/Yuva007uv' },
  ];

  return (
    <div className="stack-card-content contact-card-content" id="contact">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '500px' }}>
          <div className="section-tag" style={{ borderBottomColor: '#ff3333' }}>Get In Touch</div>
          <h2 className="section-title contact-section-red-title" style={{ marginBottom: '16px' }}>Let's <span>Connect</span></h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: '40px' }}>
            Have a data challenge or an AI project idea? My inbox is always open. Let's turn your data into a competitive advantage!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
            {contacts.map((c) => (
              <a key={c.platform} href={c.url} target={c.platform !== 'Gmail' ? '_blank' : undefined} rel="noopener noreferrer" className="contact-link-card">
                <div className="contact-link-left">
                  <div className="contact-link-icon">{c.icon}</div>
                  <div className="contact-link-text">{c.platform}</div>
                </div>
                <span className="contact-link-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">YUVARAJ E</div>
      <p className="footer-text">© 2025 · Data Analyst & AI Engineer · Built with passion <FaFire style={{ color: '#ff3333', marginLeft: '4px' }} /></p>
    </footer>
  )
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const pageRef = useFadeIn();
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Close modal when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div ref={pageRef}>
      <CustomCursor />
      {/* Lightbox Modal */}
      {selectedCertificate && (
        <div className="certificate-modal-overlay" onClick={() => setSelectedCertificate(null)}>
          <div className="certificate-modal-content">
            <button className="certificate-modal-close" onClick={() => setSelectedCertificate(null)}>×</button>
            <img src={selectedCertificate} alt="Selected Certificate" className="certificate-modal-image" />
          </div>
        </div>
      )}

      <div className="dot-grid-bg" />
      <div className="app">
        <StaggeredMenu
          position="right"
          items={MENU_ITEMS}
          socialItems={MENU_SOCIALS}
          displaySocials
          displayItemNumbering={true}
          menuButtonColor="#1a1a1a"
          openMenuButtonColor="#111"
          changeMenuColorOnOpen={true}
          colors={MENU_COLORS}
          accentColor="#5227FF"
          isFixed={true}
        />
        <main>
          {/* ── 1. ScrollFloat Intro ── */}
          <IntroSection />

          {/* ── 2. Standard Sections ── */}
          <div className="portfolio-sections">
            <section className="portfolio-section-card card-white"><HeroCard /></section>
            <section id="about" className="portfolio-section-card card-light"><AboutCard /></section>
            <section id="skills" className="portfolio-section-card card-white"><SkillsCard /></section>
            <section id="journey" className="portfolio-section-card card-light"><JourneyCard /></section>
            <section id="internship" className="portfolio-section-card card-white"><InternshipCard onCertificateClick={setSelectedCertificate} /></section>
            <section id="projects" className="portfolio-section-card card-light"><ProjectsCard /></section>
            <section id="certificates" className="portfolio-section-card card-white"><CertificatesCard onCertificateClick={setSelectedCertificate} /></section>
            <section id="contact" className="portfolio-section-card card-black"><ContactCard /></section>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
