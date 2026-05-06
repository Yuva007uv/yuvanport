import React, { useRef, useState } from 'react';
import { FaBook, FaGraduationCap, FaGithub } from 'react-icons/fa';
import './ProjectSection.css';

const PROJECTS = [
  {
    num: '01',
    title: 'Student Class Performance',
    desc: 'Interactive analytics dashboard tracking student performance metrics across classes. Features real-time visualizations and trend analysis.',
    tags: ['Data Analytics', 'Power BI'],
    liveUrl: 'https://69a84e4e6abaf20f8a6e20be--classperformancedasboard.netlify.app/',
    githubUrl: null,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000'
  },
  {
    num: '02',
    title: 'Education Lead Analysis',
    desc: 'Comprehensive lead analysis system for education institutions. Tracks enrollment patterns and identifies high-potential segments.',
    tags: ['Lead Analytics', 'Python', 'SQL'],
    liveUrl: null,
    githubUrl: 'https://github.com/Yuva007uv/education-lead-analysis-dashboard',
    image: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&q=80&w=2000'
  }
];

export default function ProjectSection() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Invisible anchor for nav */}
      <div id="projects" style={{ position: 'absolute', transform: 'translateY(-100vh)' }}></div>
      
      {/* Sidebar Trigger */}
      <button className="project-sidebar-trigger" onClick={() => setSidebarOpen(true)}>
        <span className="trigger-text">INDEX</span>
        <div className="trigger-lines">
          <span />
          <span />
          <span />
        </div>
      </button>

      {/* Sidebar Overlay */}
      <div className={`project-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-close" onClick={() => setSidebarOpen(false)}>CLOSE</div>
        <div className="sidebar-content">
          <h3 className="sidebar-title">WORK INDEX</h3>
          <ul className="sidebar-list">
            {PROJECTS.map((proj, i) => (
              <li key={i} onClick={() => {
                setSidebarOpen(false);
                document.getElementById(`project-${i}`).scrollIntoView({ behavior: 'smooth' });
              }}>
                <span className="sidebar-num">{proj.num}</span>
                <span className="sidebar-proj-title">{proj.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {PROJECTS.map((proj, i) => (
        <section key={i} id={`project-${i}`} className="project-fullscreen">
          <div className="project-image-wrapper">
            <img src={proj.image} alt={proj.title} className="project-hero-image" loading="lazy" />
            <div className="project-overlay" />
          </div>
          
          <div className="project-content">
            <div className="project-top-meta">
              <span className="project-number">{proj.num}</span>
              <div className="project-tags">
                {proj.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
            
            <div className="project-bottom">
              <h2 className="project-massive-title">{proj.title}</h2>
              <div className="project-details">
                <p>{proj.desc}</p>
                <div className="project-links">
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="project-btn">LAUNCH PROJECT</a>
                  )}
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="project-btn project-btn-outline"><FaGithub /> VIEW CODE</a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
