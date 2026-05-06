import React, { useEffect } from 'react';
import './ActiveMenu.css';

export default function ActiveMenu({ isOpen, toggleMenu, onNavigate }) {
  // Prevent scrolling when menu is open (just in case)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto'; // Fixed scroll issue
    }
  }, [isOpen]);

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ];

  const socials = [
    { label: 'Instagram', url: 'https://instagram.com/swag_u1_' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yuvanshankar-m-41b7a62bb' },
    { label: 'GitHub', url: 'https://github.com/myuvan1704' },
  ];

  const handleLinkClick = (id) => {
    onNavigate(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    toggleMenu();
  };

  return (
    <>
      <button 
        className={`active-menu-button ${isOpen ? 'open' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`active-menu-overlay ${isOpen ? 'open' : ''}`}>
        <div className="menu-panel left"></div>
        <div className="menu-panel right"></div>
        
        <div className="menu-content">
          <div className="menu-links">
            {links.map((link) => (
              <a 
                key={link.id} 
                className="menu-link" 
                data-text={link.label}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="menu-socials">
            {socials.map(social => (
              <a 
                key={social.label} 
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="menu-social-link"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
