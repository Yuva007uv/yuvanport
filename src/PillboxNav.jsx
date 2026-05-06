import React, { useEffect, useState } from 'react';
import './PillboxNav.css';

export default function PillboxNav() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down - hide
        setIsVisible(false);
      } else {
        // Scrolling up - show
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`pillbox-nav ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="pillbox-container">
        <a href="#projects" className="pillbox-link" data-text="Work">
          <span>Work</span>
        </a>
        <div className="pillbox-divider"></div>
        <a href="#contact" className="pillbox-link" data-text="Contact">
          <span>Contact</span>
        </a>
      </div>
    </nav>
  );
}
